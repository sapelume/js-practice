/* ── Sapelume · l18/debug-2 ──────────────────────────────
   কাজ: Debug 2: ভুল চিহ্ন
   কী করবে: নিজের error class-এ তিনটা ভুল: message হারিয়ে যায়,
   NotFoundError-কে "ভুল input" ভাবা হয়, আর তার নাম ভুল আসে। Output হবে
   নিচের মতো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - super()-এ কী পাঠানো হচ্ছে?
     - NotFoundError কি এক রকম ValidationError? কার থেকে extends করা উচিত?
     - নিজের name বসানো আছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class ValidationError extends Error {
  constructor(message) {
    super();
    this.name = "ValidationError";
  }
}

class NotFoundError extends ValidationError {
  constructor(id) {
    super(`id ${id}, এমন task নেই`);
  }
}

function explain(e) {
  if (e instanceof ValidationError) return `ভুল input: ${e.message}`;
  if (e instanceof NotFoundError) return `খুঁজে পাইনি: ${e.message}`;
  return "অজানা সমস্যা";
}

console.log(explain(new ValidationError("নাম খালি")));
console.log(explain(new NotFoundError(7)));
console.log(explain(new TypeError("x")));
const e = new NotFoundError(3);
console.log(`${e.name}: ${e.message}`);
