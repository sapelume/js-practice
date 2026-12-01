/* ── Sapelume · l10/27-fix-tofixed ───────────────────────
   কাজ: বিলে 10.5020 টাকা!
   কী করবে: বিলে অদ্ভুত লেখা আসছে। toFixed কোথায় বসেছে দেখো; হিসাব আগে,
   toFixed শেষে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l10/27-fix-tofixed/fixed.js চালাও, দেখো কী আসে।
     - কেন + জুড়ে দিচ্ছে? (Topic 6)
     - হিসাব পয়সায় করো, toFixed শুধু দেখানোর সময়।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const salad = (10.5).toFixed(2);
const bill = salad + 20;
console.log(`বিল: ${bill} টাকা`);
