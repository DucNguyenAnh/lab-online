// Scenario definitions (fixed virtual wiring + starter code) and the
// heuristic pass/fail checkers for the Arduino programming practice.
// The "hardware" is fixed per scenario (like a real wired breadboard) —
// students only write the sketch, which is the point of the reference
// site's "Lập trình Arduino" category.

export type ComponentKind = "led" | "button" | "pir" | "buzzer" | "ldr";

// Pin 14 is the internal number for A0 (real Arduino Uno numbering continues
// right after the digital pins 0-13), shown to students as "A0".
export const PIN_LABELS: Record<number, string> = { 14: "A0" };

function pinLabel(pin: number): string {
  return PIN_LABELS[pin] ?? String(pin);
}

export interface BoardComponent {
  kind: ComponentKind;
  pin: number;
  /** Short name, e.g. "LED Đỏ" — the pin number is appended dynamically at
   * render time (from the resolved, possibly-remapped pin), never baked in. */
  name: string;
  color?: string; // for LEDs
}

export function componentLabel(comp: BoardComponent): string {
  return `${comp.name} — chân ${pinLabel(comp.pin)}`;
}

export interface PinEvent {
  pin: number;
  value: number;
  t: number;
}

export interface CheckItem {
  id: string;
  label: string;
  passed: boolean;
  detail?: string;
  /** false for informational/bonus rows that shouldn't block an "all done" state. */
  required?: boolean;
}

export function checklistComplete(items: CheckItem[]): boolean {
  const required = items.filter((i) => i.required !== false);
  return required.length > 0 && required.every((i) => i.passed);
}

export interface ArduinoScenario {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  components: BoardComponent[];
  starterCode: string;
  instructions: string[];
  hasChecker: boolean;
}

export const BLINK_SCENARIO: ArduinoScenario = {
  id: "blink",
  title: "Khởi động — Nhấp nháy LED",
  shortLabel: "Nhấp nháy LED",
  summary:
    "Bài kinh điển đầu tiên của mọi người học Arduino: làm một chiếc đèn LED nhấp nháy bật/tắt liên tục.",
  components: [{ kind: "led", pin: 13, name: "LED", color: "#f59e0b" }],
  starterCode: `void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}
`,
  instructions: [
    "pinMode(13, OUTPUT) báo cho Arduino biết chân 13 dùng để xuất tín hiệu điều khiển LED.",
    "digitalWrite(13, HIGH) cấp điện cho LED (sáng), LOW ngắt điện (tắt).",
    "delay(500) tạm dừng chương trình 500 mili-giây (0.5 giây) trước khi chạy lệnh tiếp theo.",
    "Thử đổi 500 thành 100 hoặc 2000 rồi bấm Chạy lại để thấy tốc độ nhấp nháy thay đổi.",
  ],
  hasChecker: false,
};

export const TRAFFIC_SCENARIO: ArduinoScenario = {
  id: "traffic",
  title: "Điều khiển đèn giao thông",
  shortLabel: "Đèn giao thông",
  summary:
    "Lập trình chu kỳ Đỏ – Xanh – Vàng của một cột đèn giao thông bằng 3 LED, đúng nguyên tắc không bao giờ để đèn đỏ và xanh cùng sáng.",
  components: [
    { kind: "led", pin: 10, name: "LED Đỏ", color: "#dc2626" },
    { kind: "led", pin: 11, name: "LED Vàng", color: "#f59e0b" },
    { kind: "led", pin: 12, name: "LED Xanh", color: "#16a34a" },
  ],
  starterCode: `int red = 10;
int yellow = 11;
int green = 12;

void setup() {
  pinMode(red, OUTPUT);
  pinMode(yellow, OUTPUT);
  pinMode(green, OUTPUT);
}

void loop() {
  // Đỏ dừng lại
  digitalWrite(red, HIGH);
  delay(2000);
  digitalWrite(red, LOW);

  // Xanh được đi
  digitalWrite(green, HIGH);
  delay(2000);
  digitalWrite(green, LOW);

  // Vàng chuẩn bị chuyển pha (nên ngắn hơn đỏ & xanh)
  digitalWrite(yellow, HIGH);
  delay(500);
  digitalWrite(yellow, LOW);
}
`,
  instructions: [
    "3 đèn LED đã được nối sẵn vào chân 10 (Đỏ), 11 (Vàng), 12 (Xanh) — bạn chỉ cần viết đúng mã lệnh.",
    "Quy tắc an toàn giao thông: Đỏ và Xanh không bao giờ được sáng cùng lúc.",
    "Đèn Vàng chỉ báo hiệu chuyển pha nên thời gian sáng phải ngắn hơn Đỏ và Xanh rõ rệt.",
    "Hãy thử thêm biến đếm số chu kỳ và in ra Serial Monitor bằng Serial.println().",
  ],
  hasChecker: true,
};

export const PIR_SCENARIO: ArduinoScenario = {
  id: "pir",
  title: "Cảm biến chuyển động PIR",
  shortLabel: "Cảm biến PIR",
  summary:
    "Đọc tín hiệu từ cảm biến thân nhiệt hồng ngoại PIR để tự động bật đèn khi có người đi qua, giống hệ thống đèn hành lang cảm biến chuyển động.",
  components: [
    { kind: "pir", pin: 2, name: "Cảm biến PIR" },
    { kind: "led", pin: 8, name: "LED chiếu sáng", color: "#fde68a" },
  ],
  starterCode: `int pirPin = 2;
int ledPin = 8;

void setup() {
  pinMode(pirPin, INPUT);
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int motion = digitalRead(pirPin);
  if (motion == HIGH) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Phat hien chuyen dong!");
  } else {
    digitalWrite(ledPin, LOW);
  }
  delay(100);
}
`,
  instructions: [
    "Cảm biến PIR gắn ở chân 2 (ngõ vào), LED chiếu sáng gắn ở chân 8 (ngõ ra).",
    "Bấm nút \"Giả lập chuyển động\" bên dưới bảng mạch để mô phỏng có người đi ngang qua cảm biến.",
    "Mục tiêu cơ bản: LED bật ngay khi có chuyển động, tắt khi hết chuyển động.",
    "Nâng cao (thử thách thêm): dùng millis() để LED vẫn sáng thêm vài giây sau khi hết chuyển động, giống đèn cảm biến hành lang thật — tránh đèn tắt/bật chớp nhoáng khi người đi chậm.",
  ],
  hasChecker: true,
};

export const LDR_SCENARIO: ArduinoScenario = {
  id: "ldr",
  title: "Tự động điều chỉnh độ sáng LED theo môi trường",
  shortLabel: "Đèn tự động theo ánh sáng",
  summary:
    "Đọc giá trị điện trở quang (ĐTQ) qua cổng tương tự A0 rồi điều chế độ rộng xung (PWM) để tự động tăng/giảm độ sáng LED theo ánh sáng môi trường — đúng mã nguồn mẫu của Bài 26.",
  components: [
    { kind: "led", pin: 13, name: "LED hiệu chuẩn (LED_BUILTIN)", color: "#f59e0b" },
    { kind: "ldr", pin: 14, name: "Điện trở quang (ĐTQ)" },
    { kind: "led", pin: 9, name: "LED chiếu sáng", color: "#fde68a" },
  ],
  starterCode: `// Khai báo các hằng số
const int sensorPin = A0; // Chân nối với điện trở quang
const int ledPin = 9;     // Chân nối với LED
// Khởi tạo các biến số
int sensorValue = 0;      // Giá trị đọc từ điện trở quang (ĐTQ)
int sensorMin = 1023;     // Giá trị khi ĐTQ được chiếu sáng yếu nhất
int sensorMax = 0;        // Giá trị khi ĐTQ được chiếu sáng mạnh nhất

void setup(){
  // Dùng LED trên bo để báo hiệu quá trình hiệu chuẩn điện trở quang
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // Tiến hành thủ tục hiệu chuẩn ĐTQ trong 5s đầu tiên
  calib();
  // Đọc giá trị trên ĐTQ
  sensorValue = analogRead(sensorPin);
  // Ánh xạ giá trị đọc được sang dải giá trị đã hiệu chuẩn
  sensorValue = map(sensorValue, sensorMin, sensorMax, 255, 0);
  // Xử lí trường hợp giá trị ĐTQ nằm ngoài dải hiệu chuẩn
  sensorValue = constrain(sensorValue, 0, 255);
  // Xuất ra tín hiệu điều chế độ rộng xung để điều chỉnh độ sáng thích hợp cho LED
  analogWrite(ledPin, sensorValue);
  delay(50);
  Serial.println(sensorValue);
}

void calib() {
  // Báo hiệu bắt đầu hiệu chuẩn điện trở quang, bật sáng LED
  digitalWrite(LED_BUILTIN, HIGH);
  // Quá trình hiệu chuẩn diễn ra trong 5s, bao gồm 2 hành động:
  // - Che kín điện trở quang;
  // - Ngừng che, rọi trực tiếp đèn pin/flash vào điện trở quang
  while (millis() < 5000) {
    sensorValue = analogRead(sensorPin);
    // Ghi lại giá trị khi ĐTQ được chiếu sáng yếu nhất
    if (sensorValue > sensorMax) {
      sensorMax = sensorValue;
    }
    // Ghi lại giá trị khi ĐTQ được chiếu sáng mạnh nhất
    if (sensorValue < sensorMin) {
      sensorMin = sensorValue;
    }
    delay(50);
  }
  // Báo hiệu kết thúc quá trình hiệu chuẩn, tắt LED
  digitalWrite(LED_BUILTIN, LOW);
}
`,
  instructions: [
    "Trong 5 giây đầu tiên (LED_BUILTIN sáng), kéo thanh trượt ĐTQ xuống thấp nhất rồi lên cao nhất ít nhất một lần — đó là bước hiệu chuẩn (calib) xác định giá trị sáng nhất/tối nhất.",
    "Sau khi hiệu chuẩn xong (LED_BUILTIN tắt), kéo thanh trượt ĐTQ để mô phỏng ánh sáng môi trường thay đổi và quan sát LED chiếu sáng mờ/sáng dần theo chiều ngược lại.",
    "Theo dõi Serial Monitor để xem giá trị PWM (0–255) thực tế được ghi ra chân 9 sau khi map() và constrain().",
    "Thử đổi map(sensorValue, sensorMin, sensorMax, 255, 0) thành (..., 0, 255) rồi chạy lại để xem chiều sáng/tối bị đảo ngược.",
  ],
  hasChecker: false,
};

export const ARDUINO_SCENARIOS: ArduinoScenario[] = [
  BLINK_SCENARIO,
  TRAFFIC_SCENARIO,
  PIR_SCENARIO,
  LDR_SCENARIO,
];

export function getScenario(id: string): ArduinoScenario {
  return ARDUINO_SCENARIOS.find((s) => s.id === id) ?? BLINK_SCENARIO;
}

export interface PinModeCall {
  pin: number;
  mode: number;
}

/**
 * The wiring is editable through the code: whichever pin(s) the sketch's
 * setup() actually calls pinMode(..., OUTPUT/INPUT) on are matched, in
 * call order, against this scenario's output/input component slots — so
 * if a student changes a pin number, the drawn wiring moves with it.
 * Falls back to the scenario's documented default pin for any slot the
 * code hasn't declared (yet).
 */
export function resolveComponentPins(scenario: ArduinoScenario, pinModeCalls: PinModeCall[]): BoardComponent[] {
  const outputPins = pinModeCalls.filter((c) => c.mode === 1).map((c) => c.pin);
  const inputPins = pinModeCalls.filter((c) => c.mode === 0 || c.mode === 2).map((c) => c.pin);
  let oi = 0;
  let ii = 0;
  return scenario.components.map((comp) => {
    const isOutput = comp.kind === "led" || comp.kind === "buzzer";
    if (isOutput) {
      const pin = outputPins[oi] ?? comp.pin;
      oi++;
      return { ...comp, pin };
    }
    const pin = inputPins[ii] ?? comp.pin;
    ii++;
    return { ...comp, pin };
  });
}

// ---------- Checkers ----------

function onIntervals(events: PinEvent[], pin: number, endT: number): { start: number; end: number }[] {
  const pinEvents = events.filter((e) => e.pin === pin).sort((a, b) => a.t - b.t);
  const intervals: { start: number; end: number }[] = [];
  let openAt: number | null = null;
  for (const e of pinEvents) {
    if (e.value === 1 && openAt === null) openAt = e.t;
    else if (e.value === 0 && openAt !== null) {
      intervals.push({ start: openAt, end: e.t });
      openAt = null;
    }
  }
  if (openAt !== null) intervals.push({ start: openAt, end: endT });
  return intervals;
}

function avgDuration(intervals: { start: number; end: number }[]): number {
  if (intervals.length === 0) return 0;
  return intervals.reduce((sum, i) => sum + (i.end - i.start), 0) / intervals.length;
}

function overlaps(a: { start: number; end: number }[], b: { start: number; end: number }[]): boolean {
  for (const ia of a) {
    for (const ib of b) {
      if (ia.start < ib.end && ib.start < ia.end) return true;
    }
  }
  return false;
}

export function checkTraffic(
  events: PinEvent[],
  nowMs: number,
  pins: { red: number; yellow: number; green: number }
): CheckItem[] {
  const { red: redPin, yellow: yellowPin, green: greenPin } = pins;

  const redOn = onIntervals(events, redPin, nowMs);
  const yellowOn = onIntervals(events, yellowPin, nowMs);
  const greenOn = onIntervals(events, greenPin, nowMs);

  const enoughData = redOn.length >= 1 && greenOn.length >= 1 && nowMs > 1500;

  if (!enoughData) {
    return [
      {
        id: "data",
        label: "Đang thu thập dữ liệu — hãy để mạch chạy thêm vài giây...",
        passed: false,
        required: false,
      },
    ];
  }

  const allLit = redOn.length > 0 && yellowOn.length > 0 && greenOn.length > 0;
  const noOverlap = !overlaps(redOn, greenOn);
  const redAvg = avgDuration(redOn);
  const yellowAvg = avgDuration(yellowOn);
  const greenAvg = avgDuration(greenOn);
  const yellowShorter = yellowOn.length > 0 && yellowAvg < redAvg && yellowAvg < greenAvg;

  return [
    {
      id: "all-lit",
      label: "Cả 3 đèn Đỏ – Vàng – Xanh đều được bật sáng",
      passed: allLit,
      detail: allLit ? undefined : "Thiếu một màu đèn chưa từng sáng lên.",
    },
    {
      id: "no-overlap",
      label: "Đèn Đỏ và Xanh không bao giờ sáng cùng lúc",
      passed: noOverlap,
      detail: noOverlap ? undefined : "Phát hiện thời điểm Đỏ và Xanh cùng sáng — rất nguy hiểm!",
    },
    {
      id: "yellow-short",
      label: "Đèn Vàng sáng ngắn hơn Đỏ và Xanh",
      passed: yellowShorter,
      detail: yellowShorter
        ? undefined
        : `Vàng đang sáng trung bình ${Math.round(yellowAvg)}ms — nên ngắn hơn Đỏ (${Math.round(redAvg)}ms) và Xanh (${Math.round(greenAvg)}ms).`,
    },
  ];
}

export interface PirCheckState {
  lastMotionOnAt: number | null;
  lastMotionOffAt: number | null;
}

export function checkPir(events: PinEvent[], nowMs: number, state: PirCheckState, ledPin: number): CheckItem[] {
  const ledEvents = events.filter((e) => e.pin === ledPin).sort((a, b) => a.t - b.t);

  const items: CheckItem[] = [];

  if (state.lastMotionOnAt === null) {
    items.push({
      id: "start",
      label: "Bấm \"Giả lập chuyển động\" để bắt đầu kiểm tra",
      passed: false,
      required: false,
    });
    return items;
  }

  const litAfterMotion = ledEvents.find((e) => e.value === 1 && e.t >= state.lastMotionOnAt!);
  const respondedFast = litAfterMotion !== undefined && litAfterMotion.t - state.lastMotionOnAt! <= 1500;
  items.push({
    id: "led-on",
    label: "LED bật sáng khi phát hiện chuyển động",
    passed: respondedFast,
    detail: respondedFast
      ? undefined
      : "Chưa thấy LED bật — kiểm tra digitalRead(pirPin) và điều kiện if trong loop().",
  });

  if (state.lastMotionOffAt !== null) {
    const offAfterStop = ledEvents.find((e) => e.value === 0 && e.t >= state.lastMotionOffAt!);
    const turnsOff = offAfterStop !== undefined;
    items.push({
      id: "led-off",
      label: "LED tắt sau khi hết chuyển động",
      passed: turnsOff,
      detail: turnsOff ? undefined : "LED vẫn sáng mãi dù đã tắt chuyển động — kiểm tra lại nhánh else.",
    });

    if (turnsOff && offAfterStop) {
      const holdMs = offAfterStop.t - state.lastMotionOffAt;
      items.push({
        id: "hold-bonus",
        label: "🌟 Nâng cao: đèn giữ sáng thêm một lúc sau khi hết chuyển động (giống đèn thật)",
        passed: holdMs >= 800,
        required: false,
        detail: holdMs >= 800 ? `Giữ sáng thêm ${Math.round(holdMs)}ms` : "Hiện LED tắt gần như ngay lập tức — thử dùng millis() để giữ đèn sáng thêm vài giây.",
      });
    }
  }

  return items;
}
