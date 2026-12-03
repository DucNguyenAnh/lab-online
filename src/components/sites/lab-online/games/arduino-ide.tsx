"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Square, RotateCcw, Terminal, PartyPopper, CircleCheck, CircleX, Gauge } from "lucide-react";
import { createInterpreter, SketchError, type YieldAction } from "@/lib/sites/lab-online/arduino-sim";
import {
  checkPir,
  checkTraffic,
  checklistComplete,
  resolveComponentPins,
  type ArduinoScenario,
  type BoardComponent,
  type CheckItem,
  type PinEvent,
  type PinModeCall,
  type PirCheckState,
} from "@/lib/sites/lab-online/arduino-scenarios";
import { ArduinoBoard } from "@/components/sites/lab-online/games/arduino-board";
import { TrafficIntersection } from "@/components/sites/lab-online/games/traffic-intersection";
import { LdrChart, type LdrSample } from "@/components/sites/lab-online/games/ldr-chart";
import { cn } from "@/lib/utils";

const MAX_LDR_SAMPLES = 60;

const MAX_EVENTS = 1200;
const MAX_LOG_LINES = 300;
const SPEEDS = [1, 2, 4] as const;

export function ArduinoIde({ scenario }: { scenario: ArduinoScenario }) {
  const [code, setCode] = useState(scenario.starterCode);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pinValues, setPinValues] = useState<Record<number, number>>({});
  const [serialLog, setSerialLog] = useState<string[]>([]);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [checklist, setChecklist] = useState<CheckItem[]>([]);
  const [resolvedComponents, setResolvedComponents] = useState<BoardComponent[]>(scenario.components);
  const [ldrSamples, setLdrSamples] = useState<LdrSample[]>([]);

  const genRef = useRef<Generator<YieldAction, void> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const runIdRef = useRef(0);
  const simTimeRef = useRef(0);
  const speedRef = useRef<number>(1);
  const inputPinsRef = useRef<Record<number, number>>({});
  const analogPinsRef = useRef<Record<number, number>>({});
  const eventsRef = useRef<PinEvent[]>([]);
  const pinModeCallsRef = useRef<PinModeCall[]>([]);
  const resolvedRef = useRef<BoardComponent[]>(scenario.components);
  const pirStateRef = useRef<PirCheckState>({ lastMotionOnAt: null, lastMotionOffAt: null });
  const logBufferRef = useRef<string[]>([]);
  const logTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const serialEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    serialEndRef.current?.scrollIntoView({ block: "nearest" });
  }, [serialLog]);

  useEffect(() => {
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      runIdRef.current++;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (logTimerRef.current) clearTimeout(logTimerRef.current);
    };
  }, []);

  function recomputeChecklist() {
    if (scenario.id === "traffic") {
      const [r, y, g] = resolvedRef.current;
      setChecklist(
        checkTraffic(eventsRef.current, simTimeRef.current, { red: r.pin, yellow: y.pin, green: g.pin })
      );
    } else if (scenario.id === "pir") {
      const ledComp = resolvedRef.current.find((c) => c.kind === "led" || c.kind === "buzzer");
      setChecklist(checkPir(eventsRef.current, simTimeRef.current, pirStateRef.current, ledComp?.pin ?? 8));
    }
  }

  function handlePinMode(pin: number, mode: number) {
    pinModeCallsRef.current.push({ pin, mode });
    const next = resolveComponentPins(scenario, pinModeCallsRef.current);
    resolvedRef.current = next;
    setResolvedComponents(next);
  }

  function flushLog() {
    logTimerRef.current = null;
    if (logBufferRef.current.length === 0) return;
    const chunk = logBufferRef.current;
    logBufferRef.current = [];
    setSerialLog((prev) => [...prev, ...chunk].slice(-MAX_LOG_LINES));
  }

  function queueLog(line: string) {
    logBufferRef.current.push(line);
    if (!logTimerRef.current) {
      logTimerRef.current = setTimeout(flushLog, 16);
    }
  }

  function recordWrite(pin: number, value: number) {
    eventsRef.current.push({ pin, value, t: simTimeRef.current });
    if (eventsRef.current.length > MAX_EVENTS) {
      eventsRef.current = eventsRef.current.slice(-MAX_EVENTS);
    }
    setPinValues((prev) => (prev[pin] === value ? prev : { ...prev, [pin]: value }));
    if (scenario.hasChecker) recomputeChecklist();

    if (scenario.id === "ldr") {
      const dimLed = resolvedRef.current.find((c) => c.kind === "led" && c.pin !== 13);
      const ldr = resolvedRef.current.find((c) => c.kind === "ldr");
      if (dimLed && pin === dimLed.pin && ldr) {
        const sensor = analogPinsRef.current[ldr.pin] ?? 512;
        setLdrSamples((prev) => [...prev, { sensor, pwm: value }].slice(-MAX_LDR_SAMPLES));
      }
    }
  }

  function step(myRunId: number) {
    if (myRunId !== runIdRef.current) return;
    const gen = genRef.current;
    if (!gen) return;

    let res: IteratorResult<YieldAction, void>;
    try {
      res = gen.next();
    } catch (e) {
      const msg = e instanceof SketchError ? `Dòng ${e.line || "?"}: ${e.message}` : String((e as Error).message ?? e);
      setError(msg);
      setRunning(false);
      return;
    }
    if (res.done) return;

    if (res.value.type === "delay") {
      const ms = Math.max(0, res.value.ms);
      timeoutRef.current = setTimeout(() => {
        if (myRunId !== runIdRef.current) return;
        simTimeRef.current += ms;
        step(myRunId);
      }, ms / speedRef.current);
    } else {
      timeoutRef.current = setTimeout(() => step(myRunId), 0);
    }
  }

  function handleRun() {
    runIdRef.current++;
    const myRunId = runIdRef.current;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    setError(null);
    setSerialLog([]);
    logBufferRef.current = [];
    eventsRef.current = [];
    simTimeRef.current = 0;
    pirStateRef.current = { lastMotionOnAt: null, lastMotionOffAt: null };
    pinModeCallsRef.current = [];
    resolvedRef.current = scenario.components;
    setResolvedComponents(scenario.components);
    setChecklist([]);
    setLdrSamples([]);
    for (const comp of scenario.components) {
      if (comp.kind === "ldr") analogPinsRef.current[comp.pin] = analogPinsRef.current[comp.pin] ?? 512;
    }
    setPinValues((prev) => {
      const next: Record<number, number> = {};
      for (const comp of scenario.components) {
        if (comp.kind === "button" || comp.kind === "pir") next[comp.pin] = prev[comp.pin] ?? 0;
        if (comp.kind === "ldr") next[comp.pin] = analogPinsRef.current[comp.pin];
      }
      return next;
    });

    try {
      const interp = createInterpreter(code, {
        pinMode: (pin, mode) => handlePinMode(pin, mode),
        digitalWrite: (pin, value) => recordWrite(pin, value ? 1 : 0),
        digitalRead: (pin) => inputPinsRef.current[pin] ?? 0,
        analogWrite: (pin, value) => recordWrite(pin, value),
        analogRead: (pin) => analogPinsRef.current[pin] ?? 512,
        millis: () => simTimeRef.current,
        print: (text) => queueLog(text),
        println: (text) => queueLog(text + "\n"),
      });
      genRef.current = interp.run();
    } catch (e) {
      const msg = e instanceof SketchError ? `Dòng ${e.line || "?"}: ${e.message}` : String((e as Error).message ?? e);
      setError(msg);
      return;
    }

    setRunning(true);
    step(myRunId);
  }

  function handleStop() {
    runIdRef.current++;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setRunning(false);
  }

  function handleReset() {
    handleStop();
    setCode(scenario.starterCode);
    setError(null);
    setSerialLog([]);
    setPinValues({});
    setChecklist([]);
    setLdrSamples([]);
    eventsRef.current = [];
    inputPinsRef.current = {};
    analogPinsRef.current = {};
    pinModeCallsRef.current = [];
    resolvedRef.current = scenario.components;
    setResolvedComponents(scenario.components);
  }

  function handleSetAnalogInput(pin: number, value: number) {
    analogPinsRef.current[pin] = value;
    setPinValues((prev) => ({ ...prev, [pin]: value }));
  }

  function handleToggleInput(pin: number) {
    const next = inputPinsRef.current[pin] ? 0 : 1;
    inputPinsRef.current[pin] = next;
    setPinValues((prev) => ({ ...prev, [pin]: next }));

    if (scenario.id === "pir") {
      if (next === 1) pirStateRef.current.lastMotionOnAt = simTimeRef.current;
      else pirStateRef.current.lastMotionOffAt = simTimeRef.current;
    }
    if (scenario.hasChecker) recomputeChecklist();
  }

  const allDone = checklistComplete(checklist);
  const lines = code.split("\n");

  return (
    <div className="rounded-2xl border-2 border-[#211d35] bg-white p-4 shadow-[4px_4px_0px_#211d35] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-black tracking-wide text-[#5b5568] uppercase">{scenario.title}</p>
          <p className="mt-0.5 max-w-xl text-xs text-[#8a8396]">{scenario.summary}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={running ? handleStop : handleRun}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0px_#211d35] transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#211d35]",
              running ? "bg-[#fee2e2] text-[#dc2626]" : "bg-[#dcfce7] text-[#16a34a]"
            )}
          >
            {running ? <Square className="size-3.5" /> : <Play className="size-3.5" />}
            {running ? "Dừng" : "Chạy"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#211d35] bg-white px-3 py-1.5 text-xs font-bold text-[#211d35] shadow-[2px_2px_0px_#211d35] transition hover:bg-[#f9f8fc]"
          >
            <RotateCcw className="size-3.5" />
            Làm lại
          </button>
          <div className="ml-1 flex items-center gap-1 rounded-lg border-2 border-[#211d35] bg-white px-1.5 py-1">
            <Gauge className="size-3.5 text-[#5b5568]" />
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={cn(
                  "rounded px-1.5 py-0.5 text-[10px] font-black",
                  speed === s ? "bg-[#211d35] text-white" : "text-[#5b5568] hover:bg-[#f1eefa]"
                )}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <ArduinoBoard
          scenario={{ ...scenario, components: resolvedComponents }}
          pinValues={pinValues}
          onToggleInput={handleToggleInput}
          onSetAnalogInput={handleSetAnalogInput}
        />

        {scenario.id === "traffic" && (
          <TrafficIntersection
            redOn={(pinValues[resolvedComponents[0]?.pin] ?? 0) > 0}
            yellowOn={(pinValues[resolvedComponents[1]?.pin] ?? 0) > 0}
            greenOn={(pinValues[resolvedComponents[2]?.pin] ?? 0) > 0}
          />
        )}

        {scenario.id === "ldr" && <LdrChart samples={ldrSamples} />}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {/* Code editor */}
        <div className="min-w-0 overflow-hidden rounded-xl border-2 border-[#211d35]">
          <div className="flex items-center gap-2 bg-[#f2f0f8] px-3 py-2">
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ef4444]" />
              <span className="size-2.5 rounded-full bg-[#f59e0b]" />
              <span className="size-2.5 rounded-full bg-[#16a34a]" />
            </div>
            <span className="font-mono text-xs font-semibold text-[#5b5568]">mach_dieu_khien.ino</span>
          </div>
          <div className="flex max-h-[420px] overflow-auto bg-[#1e1b2e]">
            <div
              aria-hidden
              className="select-none bg-[#17152380] px-2 py-3 text-right font-mono text-[12px] leading-5 text-[#6b6480]"
            >
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  const el = e.currentTarget;
                  const start = el.selectionStart;
                  const end = el.selectionEnd;
                  const next = code.slice(0, start) + "  " + code.slice(end);
                  setCode(next);
                  requestAnimationFrame(() => {
                    el.selectionStart = el.selectionEnd = start + 2;
                  });
                }
              }}
              spellCheck={false}
              className="min-h-[420px] w-full flex-1 resize-none bg-transparent px-3 py-3 font-mono text-[12px] leading-5 text-[#e5e1f5] outline-none"
            />
          </div>
          {error && (
            <div className="flex items-start gap-2 border-t-2 border-[#211d35] bg-[#fee2e2] px-3 py-2 text-xs font-bold text-[#991b1b]">
              <CircleX className="mt-0.5 size-3.5 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Serial monitor + checklist */}
        <div className="flex min-w-0 flex-col gap-3">
          <div className="overflow-hidden rounded-xl border-2 border-[#211d35]">
            <div className="flex items-center gap-1.5 bg-[#f2f0f8] px-3 py-1.5">
              <Terminal className="size-3.5 text-[#5b5568]" />
              <span className="text-xs font-bold text-[#5b5568]">Serial Monitor</span>
            </div>
            <div className="h-28 overflow-auto bg-[#0f0d1a] px-3 py-2 font-mono text-[11px] leading-5 text-[#86efac]">
              {serialLog.length === 0 ? (
                <span className="text-[#4b4760]">(chưa có dữ liệu — gọi Serial.println() trong mã để in ra đây)</span>
              ) : (
                serialLog.join("")
              )}
              <div ref={serialEndRef} />
            </div>
          </div>

          {scenario.hasChecker && (
            <div
              className={cn(
                "rounded-xl border-2 border-[#211d35] p-3",
                allDone ? "bg-[#dcfce7]" : "bg-[#fef3c7]"
              )}
            >
              <div className="flex items-center gap-1.5 text-xs font-black text-[#211d35] uppercase">
                {allDone ? <PartyPopper className="size-3.5" /> : <CircleCheck className="size-3.5" />}
                Kiểm tra tự động
              </div>
              <ul className="mt-2 space-y-1.5">
                {checklist.length === 0 && (
                  <li className="text-xs text-[#5b5568]">Bấm &quot;Chạy&quot; để bắt đầu kiểm tra.</li>
                )}
                {checklist.map((item) => (
                  <li key={item.id} className="flex items-start gap-1.5 text-xs">
                    {item.passed ? (
                      <CircleCheck className="mt-0.5 size-3.5 shrink-0 text-[#16a34a]" />
                    ) : (
                      <CircleX className={cn("mt-0.5 size-3.5 shrink-0", item.required === false ? "text-[#a8a2b8]" : "text-[#dc2626]")} />
                    )}
                    <span className={cn("font-semibold text-[#211d35]", item.passed && "text-[#16a34a]")}>
                      {item.label}
                      {item.detail && <span className="block font-normal text-[#8a8396]">{item.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
