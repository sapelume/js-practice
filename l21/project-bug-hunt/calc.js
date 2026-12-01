// কেন: ভুল input-এ ভুল ফল না দেখিয়ে পরিষ্কার message, stderr আর exit code 1; অচেনা ভুল লুকাবে না
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

const USAGE = "ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5";

function toNumber(text) {
  const n = Number(text);
  if (text.trim() === "" || !Number.isFinite(n)) throw new ValidationError(`"${text}" সংখ্যা নয়`);
  return n;
}

function calculate(a, op, b) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "x") return a * b;
  if (op === "/") {
    if (b === 0) throw new ValidationError("0 দিয়ে ভাগ করা যায় না");
    return a / b;
  }
  throw new ValidationError(`অচেনা চিহ্ন: ${op} (চলে: + - x /)`);
}

function main(args) {
  if (args.length !== 3) throw new ValidationError(USAGE);
  const [aText, op, bText] = args;
  const a = toNumber(aText);
  const b = toNumber(bText);
  const result = Math.round(calculate(a, op, b) * 100) / 100;
  return `${a} ${op} ${b} = ${result}`;
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  if (!(error instanceof ValidationError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
