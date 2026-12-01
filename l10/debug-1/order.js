/* ── Sapelume · l10/debug-1 ──────────────────────────────
   কাজ: সুমি আপার 21 বক্স, আবার
   কী করবে: Website-এর অর্ডার program ভুল সংখ্যা দেখাচ্ছে, আর যাচাইও ঠিক বলছে
   না।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, output দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const fromForm = "2";
const bonus = 1;
const total = fromForm + bonus;
console.log("মোট বক্স:", total);
console.log("5টার কম:", total < 5);
console.log("form-এর লেখা আর সংখ্যা এক ধরন:", fromForm == 2);
