/* ── Sapelume · l18/project-calculator ───────────────────
   কাজ: Bonus project (ঐচ্ছিক): ভাঙা calculator সারানো
   কী করবে: node calc.js 12 + 5 দেখায় 12 + 5 = 125! আর ভুল input-এ কখনো
   undefined, কখনো Infinity, কখনো সব ভেঙে পড়ে। সারাও, যাতে নিচের টেবিল হুবহু
   মেলে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - আগে নিজে চালিয়ে দেখো, কোন কোন ভুল আসে; খাতায় তালিকা।
     - ValidationError class।
     - toNumber(text): সংখ্যা নয় হলে throw।
     - calculate: 0 দিয়ে ভাগ আর অচেনা চিহ্নে throw।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// node calc.js 12 + 5
const [a, op, b] = process.argv.slice(2);

function calculate(a, op, b) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "x") return a * b;
  if (op === "/") return a / b;
}

console.log(`${a} ${op} ${b} = ${calculate(a, op, b)}`);
