/* ── Sapelume · l10/19-fix-nan ───────────────────────────
   কাজ: মোট কেন NaN?
   কী করবে: তিনটা বক্সের দাম যোগ করছে, কিন্তু মোট আসছে NaN। সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l10/19-fix-nan/total.js চালাও। NaN কোথা থেকে আসছে? total-এর শুরুর
     value কী?
     - শুরুর value ঠিক করো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
let total;
total += 120;
total += 120;
total += 120;
console.log("মোট:", total);
