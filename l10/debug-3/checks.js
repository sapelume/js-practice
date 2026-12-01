/* ── Sapelume · l10/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: চার রকম ফাঁদ
   কী করবে: রিনার দিনের শেষের যাচাইয়ের file-এ চার রকম ফাঁদ: একটা &, NaN
   চেনার ভুল, খালি হিসাবের কৌটা, আর ==।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, output README-র সাথে লাইন ধরে মেলাও, একটা একটা ঠিক করো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const shopOpen = true;
const hasChicken = true;
console.log("অর্ডার নেব:", shopOpen & hasChicken);
const qty = Number("দুই");
console.log("সংখ্যা নয়:", qty === NaN);
let total;
total += 120;
total += 120;
console.log("মোট:", total);
const fromForm = "240";
console.log("form মিলেছে:", fromForm == total);
