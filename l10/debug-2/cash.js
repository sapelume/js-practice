/* ── Sapelume · l10/debug-2 ──────────────────────────────
   কাজ: মাস শেষে ক্যাশ মেলে না
   কী করবে: রিনার দিনের ক্যাশের হিসাব চালালে error, আর ঠিক করার পরও টাকার
   লেখা অদ্ভুত।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, error পড়ো, ঠিক করো; আবার চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const salad = (10.5).toFixed(2);
const chutney = 20.75;
const rice = 350;
const cash = salad + chutney + rice;
console.log(`আজকের ক্যাশ: ${cash} টাকা`);
console.log("ব্যাগ:", Math.Ceil(11 / 4));
