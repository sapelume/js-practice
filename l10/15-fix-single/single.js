/* ── Sapelume · l10/15-fix-single ────────────────────────
   কাজ: Error নেই, তবুও ভুল
   কী করবে: এই code-এ কোনো error আসে না, কিন্তু উত্তরগুলো true/false না হয়ে
   0/1 আসছে। কেন? সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l10/15-fix-single/single.js চালাও, output দেখো।
     - চিহ্নগুলো জোড়ায় আছে কি না দেখো (&&, ||)।
     - ঠিক করো, test।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const shopOpen = true;
const hasChicken = true;
const isFriday = false;
const isSick = false;
console.log("অর্ডার নেব:", shopOpen & hasChicken);
console.log("ছুটি:", isFriday | isSick);
