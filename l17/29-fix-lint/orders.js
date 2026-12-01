/* ── Sapelume · l17/29-fix-lint ──────────────────────────
   কাজ: ESLint যা বলত
   কী করবে: Code চলে, কিন্তু আমাদের ESLint config (recommended + no-var,
   eqeqeq, prefer-const) চারটা জায়গায় আপত্তি করত: var, ==, ব্যবহার না হওয়া
   variable, আর let যেটা কখনো বদলায় না।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - var → const বা let।
     - == → ===।
     - ব্যবহার না হওয়া variable মুছে ফেলো।
     - যে let কখনো বদলায় না, সেটা const।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
var orders = [
  { id: 1, status: "paid", total: 450 },
  { id: 2, status: "pending", total: 120 },
  { id: 3, status: "paid", total: 300 },
];

let label = "আজকের বিক্রি";
let unused = 0;
let sum = 0;
for (const o of orders) {
  if (o.status == "paid") sum += o.total;
}
console.log(`${label}: ${sum} টাকা`);
