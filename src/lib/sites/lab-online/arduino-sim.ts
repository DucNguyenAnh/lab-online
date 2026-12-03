// Minimal interpreter for a teaching subset of Arduino C/C++ sketches.
// Supports: global var decls, void functions (setup/loop/custom, no args),
// if/else, for, while, the usual operators, and the common Arduino built-ins
// (pinMode, digitalWrite/Read, analogWrite/Read, delay, millis, Serial.*,
// random, map, constrain, abs/min/max). delay() suspends the whole program
// via generator yield so the host can drive simulated time without blocking
// the browser, and a step budget aborts runaway loops that never delay().

export type TokenType =
  | "num"
  | "str"
  | "ident"
  | "punct"
  | "eof";

export interface Token {
  type: TokenType;
  value: string;
  num?: number;
  line: number;
}

export class SketchError extends Error {
  line: number;
  constructor(message: string, line: number) {
    super(message);
    this.line = line;
  }
}

const PUNCTUATORS = [
  "<<=", ">>=",
  "&&", "||", "==", "!=", "<=", ">=", "++", "--", "+=", "-=", "*=", "/=", "%=",
  "(", ")", "{", "}", "[", "]", ";", ",", ".", "=", "+", "-", "*", "/", "%",
  "<", ">", "!", "&", "|",
];

export function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  const n = src.length;

  function isIdentStart(c: string) {
    return /[A-Za-z_]/.test(c);
  }
  function isIdentPart(c: string) {
    return /[A-Za-z0-9_]/.test(c);
  }
  function isDigit(c: string) {
    return /[0-9]/.test(c);
  }

  while (i < n) {
    const c = src[i];

    if (c === "\n") {
      line++;
      i++;
      continue;
    }
    if (c === " " || c === "\t" || c === "\r") {
      i++;
      continue;
    }
    // Line comment
    if (c === "/" && src[i + 1] === "/") {
      while (i < n && src[i] !== "\n") i++;
      continue;
    }
    // Block comment
    if (c === "/" && src[i + 1] === "*") {
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) {
        if (src[i] === "\n") line++;
        i++;
      }
      i += 2;
      continue;
    }
    // Preprocessor lines (#define, #include) - skip the whole line, not supported.
    if (c === "#") {
      while (i < n && src[i] !== "\n") i++;
      continue;
    }

    if (isDigit(c) || (c === "." && isDigit(src[i + 1] ?? ""))) {
      let j = i;
      while (j < n && isDigit(src[j])) j++;
      if (src[j] === ".") {
        j++;
        while (j < n && isDigit(src[j])) j++;
      }
      // trailing type suffixes like 100UL, 3.0f
      while (j < n && /[uUlLfF]/.test(src[j])) j++;
      const raw = src.slice(i, j);
      const numeric = parseFloat(raw);
      tokens.push({ type: "num", value: raw, num: numeric, line });
      i = j;
      continue;
    }

    if (c === '"') {
      let j = i + 1;
      let out = "";
      while (j < n && src[j] !== '"') {
        if (src[j] === "\\" && j + 1 < n) {
          const esc = src[j + 1];
          out += esc === "n" ? "\n" : esc;
          j += 2;
        } else {
          out += src[j];
          j++;
        }
      }
      tokens.push({ type: "str", value: out, line });
      i = j + 1;
      continue;
    }

    if (c === "'") {
      // char literal -> numeric code point
      let j = i + 1;
      let ch = src[j];
      if (ch === "\\") {
        j++;
        ch = src[j] === "n" ? "\n" : src[j];
      }
      const code = ch.charCodeAt(0);
      j++;
      if (src[j] === "'") j++;
      tokens.push({ type: "num", value: String(code), num: code, line });
      i = j;
      continue;
    }

    if (isIdentStart(c)) {
      let j = i;
      while (j < n && isIdentPart(src[j])) j++;
      tokens.push({ type: "ident", value: src.slice(i, j), line });
      i = j;
      continue;
    }

    const rest = src.slice(i, i + 3);
    const match = PUNCTUATORS.find((p) => rest.startsWith(p));
    if (match) {
      tokens.push({ type: "punct", value: match, line });
      i += match.length;
      continue;
    }

    throw new SketchError(`Kí tự không hợp lệ: "${c}"`, line);
  }

  tokens.push({ type: "eof", value: "", line });
  return tokens;
}

// ---------- AST ----------

export type Expr =
  | { kind: "num"; value: number }
  | { kind: "str"; value: string }
  | { kind: "bool"; value: boolean }
  | { kind: "ident"; name: string }
  | { kind: "call"; callee: string; args: Expr[]; line: number }
  | { kind: "unary"; op: string; prefix: boolean; arg: Expr }
  | { kind: "binary"; op: string; left: Expr; right: Expr }
  | { kind: "logical"; op: "&&" | "||"; left: Expr; right: Expr }
  | { kind: "assign"; op: string; name: string; value: Expr };

export type Stmt =
  | { kind: "varDecl"; varType: string; name: string; init: Expr | null }
  | { kind: "expr"; expr: Expr }
  | { kind: "if"; test: Expr; cons: Stmt; alt: Stmt | null }
  | { kind: "for"; init: Stmt | null; test: Expr | null; update: Stmt | null; body: Stmt }
  | { kind: "while"; test: Expr; body: Stmt }
  | { kind: "block"; body: Stmt[] }
  | { kind: "return" }
  | { kind: "empty" };

export interface FunctionDecl {
  name: string;
  body: Stmt;
}

export interface Program {
  globals: { varType: string; name: string; init: Expr | null }[];
  functions: Record<string, FunctionDecl>;
}

const TYPE_KEYWORDS = new Set([
  "int", "long", "unsigned", "short", "bool", "boolean", "float", "double", "char", "byte", "void", "String", "size_t",
]);

class Parser {
  tokens: Token[];
  pos = 0;
  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }
  peek(offset = 0): Token {
    return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)];
  }
  next(): Token {
    return this.tokens[this.pos++];
  }
  check(value: string): boolean {
    const t = this.peek();
    return (t.type === "punct" || t.type === "ident") && t.value === value;
  }
  expect(value: string): Token {
    if (!this.check(value)) {
      const t = this.peek();
      throw new SketchError(`Thiếu "${value}" (gặp "${t.value || "kết thúc file"}")`, t.line);
    }
    return this.next();
  }
  match(value: string): boolean {
    if (this.check(value)) {
      this.next();
      return true;
    }
    return false;
  }

  parseProgram(): Program {
    const globals: Program["globals"] = [];
    const functions: Record<string, FunctionDecl> = {};

    while (this.peek().type !== "eof") {
      const start = this.pos;
      const typeName = this.tryParseType();
      if (!typeName) {
        const t = this.peek();
        throw new SketchError(`Không hiểu cú pháp gần "${t.value}"`, t.line);
      }
      const nameTok = this.peek();
      if (nameTok.type !== "ident") {
        throw new SketchError(`Thiếu tên sau kiểu dữ liệu "${typeName}"`, nameTok.line);
      }
      const name = this.next().value;

      if (this.check("(")) {
        // function declaration
        this.next();
        this.expect(")");
        const body = this.parseBlock();
        functions[name] = { name, body };
      } else {
        // variable declaration(s), comma separated
        this.pos = start;
        const stmt = this.parseVarDecl();
        globals.push({ varType: stmt.varType, name: stmt.name, init: stmt.init });
        while (this.match(",")) {
          // additional comma-separated declarators sharing the type
          const extraName = this.expect_ident();
          let init: Expr | null = null;
          if (this.match("=")) init = this.parseExpr();
          globals.push({ varType: stmt.varType, name: extraName, init });
        }
        this.expect(";");
      }
    }

    return { globals, functions };
  }

  expect_ident(): string {
    const t = this.peek();
    if (t.type !== "ident") throw new SketchError(`Thiếu tên biến (gặp "${t.value}")`, t.line);
    return this.next().value;
  }

  tryParseType(): string | null {
    const t = this.peek();
    if (t.type !== "ident" || !TYPE_KEYWORDS.has(t.value)) return null;
    let name = this.next().value;
    if (name === "unsigned") {
      const t2 = this.peek();
      if (t2.type === "ident" && TYPE_KEYWORDS.has(t2.value)) {
        name += " " + this.next().value;
      }
    }
    return name;
  }

  parseVarDecl(): { varType: string; name: string; init: Expr | null } {
    const varType = this.tryParseType();
    if (!varType) {
      const t = this.peek();
      throw new SketchError(`Mong đợi khai báo kiểu biến (gặp "${t.value}")`, t.line);
    }
    const name = this.expect_ident();
    let init: Expr | null = null;
    if (this.match("=")) init = this.parseExpr();
    return { varType, name, init };
  }

  parseBlock(): Stmt {
    this.expect("{");
    const body: Stmt[] = [];
    while (!this.check("}") && this.peek().type !== "eof") {
      body.push(this.parseStatement());
    }
    this.expect("}");
    return { kind: "block", body };
  }

  parseStatement(): Stmt {
    if (this.check("{")) return this.parseBlock();
    if (this.check(";")) {
      this.next();
      return { kind: "empty" };
    }
    if (this.check("if")) return this.parseIf();
    if (this.check("for")) return this.parseFor();
    if (this.check("while")) return this.parseWhile();
    if (this.check("return")) {
      this.next();
      if (!this.check(";")) this.parseExpr(); // discard returned value, void-only subset
      this.expect(";");
      return { kind: "return" };
    }
    if (this.check("break") || this.check("continue")) {
      // Not supported in this teaching subset; surface a clear error instead
      // of silently mis-executing.
      const t = this.next();
      throw new SketchError(`Chưa hỗ trợ lệnh "${t.value}" trong trình mô phỏng này`, t.line);
    }

    // variable declaration?
    const t = this.peek();
    if (t.type === "ident" && TYPE_KEYWORDS.has(t.value)) {
      const decl = this.parseVarDecl();
      const stmts: Stmt[] = [{ kind: "varDecl", varType: decl.varType, name: decl.name, init: decl.init }];
      while (this.match(",")) {
        const name = this.expect_ident();
        let init: Expr | null = null;
        if (this.match("=")) init = this.parseExpr();
        stmts.push({ kind: "varDecl", varType: decl.varType, name, init });
      }
      this.expect(";");
      return stmts.length === 1 ? stmts[0] : { kind: "block", body: stmts };
    }

    const expr = this.parseExpr();
    this.expect(";");
    return { kind: "expr", expr };
  }

  parseIf(): Stmt {
    this.expect("if");
    this.expect("(");
    const test = this.parseExpr();
    this.expect(")");
    const cons = this.parseStatement();
    let alt: Stmt | null = null;
    if (this.match("else")) {
      alt = this.parseStatement();
    }
    return { kind: "if", test, cons, alt };
  }

  parseFor(): Stmt {
    this.expect("for");
    this.expect("(");
    let init: Stmt | null = null;
    if (!this.check(";")) {
      const t = this.peek();
      if (t.type === "ident" && TYPE_KEYWORDS.has(t.value)) {
        const decl = this.parseVarDecl();
        init = { kind: "varDecl", varType: decl.varType, name: decl.name, init: decl.init };
      } else {
        init = { kind: "expr", expr: this.parseExpr() };
      }
    }
    this.expect(";");
    let test: Expr | null = null;
    if (!this.check(";")) test = this.parseExpr();
    this.expect(";");
    let update: Stmt | null = null;
    if (!this.check(")")) update = { kind: "expr", expr: this.parseExpr() };
    this.expect(")");
    const body = this.parseStatement();
    return { kind: "for", init, test, update, body };
  }

  parseWhile(): Stmt {
    this.expect("while");
    this.expect("(");
    const test = this.parseExpr();
    this.expect(")");
    const body = this.parseStatement();
    return { kind: "while", test, body };
  }

  parseExpr(): Expr {
    return this.parseAssign();
  }

  parseAssign(): Expr {
    const left = this.parseLogicalOr();
    const t = this.peek();
    if (t.type === "punct" && ["=", "+=", "-=", "*=", "/=", "%="].includes(t.value)) {
      if (left.kind !== "ident") {
        throw new SketchError("Chỉ có thể gán giá trị cho một biến", t.line);
      }
      this.next();
      const value = this.parseAssign();
      return { kind: "assign", op: t.value, name: left.name, value };
    }
    return left;
  }

  parseLogicalOr(): Expr {
    let left = this.parseLogicalAnd();
    while (this.check("||")) {
      this.next();
      const right = this.parseLogicalAnd();
      left = { kind: "logical", op: "||", left, right };
    }
    return left;
  }

  parseLogicalAnd(): Expr {
    let left = this.parseEquality();
    while (this.check("&&")) {
      this.next();
      const right = this.parseEquality();
      left = { kind: "logical", op: "&&", left, right };
    }
    return left;
  }

  parseEquality(): Expr {
    let left = this.parseRelational();
    while (this.check("==") || this.check("!=")) {
      const op = this.next().value;
      const right = this.parseRelational();
      left = { kind: "binary", op, left, right };
    }
    return left;
  }

  parseRelational(): Expr {
    let left = this.parseAdditive();
    while (this.check("<") || this.check(">") || this.check("<=") || this.check(">=")) {
      const op = this.next().value;
      const right = this.parseAdditive();
      left = { kind: "binary", op, left, right };
    }
    return left;
  }

  parseAdditive(): Expr {
    let left = this.parseMultiplicative();
    while (this.check("+") || this.check("-")) {
      const op = this.next().value;
      const right = this.parseMultiplicative();
      left = { kind: "binary", op, left, right };
    }
    return left;
  }

  parseMultiplicative(): Expr {
    let left = this.parseUnary();
    while (this.check("*") || this.check("/") || this.check("%")) {
      const op = this.next().value;
      const right = this.parseUnary();
      left = { kind: "binary", op, left, right };
    }
    return left;
  }

  parseUnary(): Expr {
    if (this.check("!") || this.check("-") || this.check("+")) {
      const op = this.next().value;
      const arg = this.parseUnary();
      if (op === "+") return arg;
      return { kind: "unary", op, prefix: true, arg };
    }
    if (this.check("++") || this.check("--")) {
      const op = this.next().value;
      const arg = this.parseUnary();
      return { kind: "unary", op, prefix: true, arg };
    }
    return this.parsePostfix();
  }

  parsePostfix(): Expr {
    let expr = this.parsePrimary();
    while (this.check("++") || this.check("--")) {
      const op = this.next().value;
      expr = { kind: "unary", op, prefix: false, arg: expr };
    }
    return expr;
  }

  parsePrimary(): Expr {
    const t = this.peek();

    if (t.type === "num") {
      this.next();
      return { kind: "num", value: t.num! };
    }
    if (t.type === "str") {
      this.next();
      return { kind: "str", value: t.value };
    }
    if (this.check("(")) {
      this.next();
      const e = this.parseExpr();
      this.expect(")");
      return e;
    }
    if (t.type === "ident") {
      if (t.value === "true") {
        this.next();
        return { kind: "bool", value: true };
      }
      if (t.value === "false") {
        this.next();
        return { kind: "bool", value: false };
      }
      let name = this.next().value;
      // dotted member access, e.g. Serial.println -> single builtin name
      while (this.check(".")) {
        this.next();
        const member = this.expect_ident();
        name += "." + member;
      }
      if (this.check("(")) {
        this.next();
        const args: Expr[] = [];
        if (!this.check(")")) {
          args.push(this.parseExpr());
          while (this.match(",")) args.push(this.parseExpr());
        }
        this.expect(")");
        return { kind: "call", callee: name, args, line: t.line };
      }
      return { kind: "ident", name };
    }

    throw new SketchError(`Không hiểu biểu thức gần "${t.value || "kết thúc file"}"`, t.line);
  }
}

export function parseSketch(src: string): Program {
  const tokens = tokenize(src);
  const parser = new Parser(tokens);
  return parser.parseProgram();
}

// ---------- Runtime ----------

export const CONSTANTS: Record<string, number> = {
  HIGH: 1,
  LOW: 0,
  INPUT: 0,
  OUTPUT: 1,
  INPUT_PULLUP: 2,
  LED_BUILTIN: 13,
  // Real Arduino Uno numbering: the analog pins continue right after the
  // digital ones, so A0..A5 are pins 14..19 — matches analogRead(A0) in
  // authentic sketches without needing special-case parsing.
  A0: 14,
  A1: 15,
  A2: 16,
  A3: 17,
  A4: 18,
  A5: 19,
  true: 1,
  false: 0,
};

export interface BoardHooks {
  pinMode(pin: number, mode: number): void;
  digitalWrite(pin: number, value: number): void;
  digitalRead(pin: number): number;
  analogWrite(pin: number, value: number): void;
  analogRead(pin: number): number;
  millis(): number;
  print(text: string): void;
  println(text: string): void;
}

type Scope = Map<string, number>;

export type YieldAction =
  | { type: "delay"; ms: number }
  | { type: "tick" };

const MAX_STEPS_PER_RESUME = 20000;

export class Interpreter {
  program: Program;
  hooks: BoardHooks;
  globals: Scope = new Map();
  steps = 0;

  constructor(program: Program, hooks: BoardHooks) {
    this.program = program;
    this.hooks = hooks;
  }

  private bumpStep(line: number) {
    this.steps++;
    if (this.steps > MAX_STEPS_PER_RESUME) {
      throw new SketchError(
        "Vòng lặp chạy quá lâu mà không có delay() — trình mô phỏng đã dừng để tránh treo trang. Hãy thêm delay() bên trong vòng lặp dài.",
        line
      );
    }
  }

  private evalExpr(expr: Expr, scope: Scope): number {
    switch (expr.kind) {
      case "num":
        return expr.value;
      case "bool":
        return expr.value ? 1 : 0;
      case "str":
        // numeric context fallback: length, not meaningful for this subset
        return expr.value.length;
      case "ident": {
        if (expr.name in CONSTANTS) return CONSTANTS[expr.name];
        if (scope.has(expr.name)) return scope.get(expr.name)!;
        if (this.globals.has(expr.name)) return this.globals.get(expr.name)!;
        throw new SketchError(`Biến "${expr.name}" chưa được khai báo`, 0);
      }
      case "unary": {
        if (expr.op === "!") return this.evalExpr(expr.arg, scope) === 0 ? 1 : 0;
        if (expr.op === "-") return -this.evalExpr(expr.arg, scope);
        if (expr.op === "++" || expr.op === "--") {
          if (expr.arg.kind !== "ident") throw new SketchError("Chỉ có thể tăng/giảm một biến", 0);
          const cur = this.evalExpr(expr.arg, scope);
          const next = expr.op === "++" ? cur + 1 : cur - 1;
          this.setVar(expr.arg.name, next, scope);
          return expr.prefix ? next : cur;
        }
        throw new SketchError(`Toán tử không hỗ trợ: ${expr.op}`, 0);
      }
      case "binary": {
        const l = this.evalExpr(expr.left, scope);
        const r = this.evalExpr(expr.right, scope);
        switch (expr.op) {
          case "+": return l + r;
          case "-": return l - r;
          case "*": return l * r;
          case "/": return r === 0 ? 0 : (Number.isInteger(l) && Number.isInteger(r) ? Math.trunc(l / r) : l / r);
          case "%": return r === 0 ? 0 : l % r;
          case "==": return l === r ? 1 : 0;
          case "!=": return l !== r ? 1 : 0;
          case "<": return l < r ? 1 : 0;
          case ">": return l > r ? 1 : 0;
          case "<=": return l <= r ? 1 : 0;
          case ">=": return l >= r ? 1 : 0;
        }
        throw new SketchError(`Toán tử không hỗ trợ: ${expr.op}`, 0);
      }
      case "logical": {
        const l = this.evalExpr(expr.left, scope);
        if (expr.op === "&&") return l !== 0 && this.evalExpr(expr.right, scope) !== 0 ? 1 : 0;
        return l !== 0 || this.evalExpr(expr.right, scope) !== 0 ? 1 : 0;
      }
      case "assign": {
        const rhs = this.evalExpr(expr.value, scope);
        let next = rhs;
        if (expr.op !== "=") {
          const cur = this.evalExpr({ kind: "ident", name: expr.name }, scope);
          if (expr.op === "+=") next = cur + rhs;
          else if (expr.op === "-=") next = cur - rhs;
          else if (expr.op === "*=") next = cur * rhs;
          else if (expr.op === "/=") next = rhs === 0 ? 0 : cur / rhs;
          else if (expr.op === "%=") next = rhs === 0 ? 0 : cur % rhs;
        }
        this.setVar(expr.name, next, scope);
        return next;
      }
      case "call":
        return this.evalCall(expr, scope);
    }
  }

  private setVar(name: string, value: number, scope: Scope) {
    if (scope.has(name)) {
      scope.set(name, value);
      return;
    }
    if (this.globals.has(name)) {
      this.globals.set(name, value);
      return;
    }
    // Implicit global assignment (lenient, matches loose sketches).
    this.globals.set(name, value);
  }

  private evalCall(expr: Extract<Expr, { kind: "call" }>, scope: Scope): number {
    const args = expr.args.map((a) => this.evalExpr(a, scope));
    const h = this.hooks;
    switch (expr.callee) {
      case "pinMode":
        h.pinMode(args[0], args[1]);
        return 0;
      case "digitalWrite":
        h.digitalWrite(args[0], args[1]);
        return 0;
      case "digitalRead":
        return h.digitalRead(args[0]);
      case "analogWrite":
        h.analogWrite(args[0], args[1]);
        return 0;
      case "analogRead":
        return h.analogRead(args[0]);
      case "millis":
        return h.millis();
      case "Serial.begin":
        return 0;
      case "Serial.print":
        h.print(this.stringifyArg(expr.args[0], scope));
        return 0;
      case "Serial.println":
        h.println(this.stringifyArg(expr.args[0], scope));
        return 0;
      case "random":
        if (args.length >= 2) return Math.floor(Math.random() * (args[1] - args[0])) + args[0];
        return Math.floor(Math.random() * args[0]);
      case "map": {
        const [v, fromLo, fromHi, toLo, toHi] = args;
        if (fromHi === fromLo) return toLo;
        return ((v - fromLo) * (toHi - toLo)) / (fromHi - fromLo) + toLo;
      }
      case "constrain": {
        const [v, lo, hi] = args;
        return Math.min(Math.max(v, lo), hi);
      }
      case "abs":
        return Math.abs(args[0]);
      case "min":
        return Math.min(args[0], args[1]);
      case "max":
        return Math.max(args[0], args[1]);
      case "sq":
        return args[0] * args[0];
      case "sqrt":
        return Math.sqrt(args[0]);
      default: {
        const fn = this.program.functions[expr.callee];
        if (!fn) throw new SketchError(`Không tìm thấy hàm "${expr.callee}"`, expr.line);
        // user functions are run to completion synchronously (no delay inside
        // custom helper functions in this teaching subset)
        this.runStmtSync(fn.body, new Map());
        return 0;
      }
    }
  }

  private stringifyArg(expr: Expr, scope: Scope): string {
    if (expr.kind === "str") return expr.value;
    const v = this.evalExpr(expr, scope);
    return Number.isInteger(v) ? String(v) : String(Math.round(v * 1000) / 1000);
  }

  private runStmtSync(stmt: Stmt, scope: Scope) {
    // Used only for delay-free helper functions; reuses the generator body
    // but drains it immediately (no delay is expected inside).
    const it = this.runStmt(stmt, scope);
    let res = it.next();
    while (!res.done) res = it.next();
  }

  private *runBlockInit(decl: { varType: string; name: string; init: Expr | null }, scope: Scope): Generator<YieldAction, void> {
    const value = decl.init ? this.evalExpr(decl.init, scope) : 0;
    scope.set(decl.name, value);
  }

  *runStmt(stmt: Stmt, scope: Scope): Generator<YieldAction, void> {
    switch (stmt.kind) {
      case "empty":
      case "return":
        return;
      case "block": {
        for (const s of stmt.body) yield* this.runStmt(s, scope);
        return;
      }
      case "varDecl": {
        yield* this.runBlockInit({ varType: stmt.varType, name: stmt.name, init: stmt.init }, scope);
        return;
      }
      case "expr": {
        this.bumpStep(0);
        if (stmt.expr.kind === "call" && stmt.expr.callee === "delay") {
          const ms = this.evalExpr(stmt.expr.args[0], scope);
          yield { type: "delay", ms };
          return;
        }
        if (stmt.expr.kind === "call" && stmt.expr.callee === "delayMicroseconds") {
          const us = this.evalExpr(stmt.expr.args[0], scope);
          yield { type: "delay", ms: us / 1000 };
          return;
        }
        this.evalExpr(stmt.expr, scope);
        return;
      }
      case "if": {
        this.bumpStep(0);
        const t = this.evalExpr(stmt.test, scope);
        if (t !== 0) yield* this.runStmt(stmt.cons, scope);
        else if (stmt.alt) yield* this.runStmt(stmt.alt, scope);
        return;
      }
      case "while": {
        let guard = 0;
        while (this.evalExpr(stmt.test, scope) !== 0) {
          this.bumpStep(0);
          yield* this.runStmt(stmt.body, scope);
          guard++;
          if (guard % 500 === 0) yield { type: "tick" };
        }
        return;
      }
      case "for": {
        const loopScope = scope; // no block-scoped shadowing in this subset
        if (stmt.init) yield* this.runStmt(stmt.init, loopScope);
        let guard = 0;
        while (stmt.test ? this.evalExpr(stmt.test, loopScope) !== 0 : true) {
          this.bumpStep(0);
          yield* this.runStmt(stmt.body, loopScope);
          if (stmt.update) yield* this.runStmt(stmt.update, loopScope);
          guard++;
          if (guard % 500 === 0) yield { type: "tick" };
        }
        return;
      }
    }
  }

  *run(): Generator<YieldAction, void> {
    const scope: Scope = new Map();
    for (const g of this.program.globals) {
      yield* this.runBlockInit(g, scope);
    }
    const setup = this.program.functions["setup"];
    const loop = this.program.functions["loop"];
    if (!setup) throw new SketchError('Thiếu hàm void setup() { ... }', 1);
    if (!loop) throw new SketchError('Thiếu hàm void loop() { ... }', 1);

    this.globals = scope;
    yield* this.runStmt(setup.body, new Map());

    for (;;) {
      this.steps = 0;
      yield* this.runStmt(loop.body, new Map());
      yield { type: "tick" };
    }
  }
}

export function createInterpreter(src: string, hooks: BoardHooks): Interpreter {
  const program = parseSketch(src);
  return new Interpreter(program, hooks);
}
