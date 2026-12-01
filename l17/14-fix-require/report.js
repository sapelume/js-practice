/* ── Sapelume · l17/14-fix-require ───────────────────────
   কাজ: পথ আর নাম
   কী করবে: report.js চালালে error। দুটো ভুল: নিজের file-এর পথ, আর নামের
   বানান। ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l17/14-fix-require/report.js চালাও, error-এর প্রথম লাইন পড়ো।
     - নিজের file হলে পথের শুরুতে কী লাগে?
     - stats.js কী নামে বাইরে দিয়েছে, দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { average, highest } = require("stats.js");

const marks = [72, 85, 64, 90];
console.log("গড়:", average(marks));
console.log("সর্বোচ্চ:", higest(marks));
