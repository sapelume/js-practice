/* ── Sapelume · l21/10-fix-green ─────────────────────────
   কাজ: চারটার দুটো সবুজ
   কী করবে: initials.js চারটা test-এর দুটো পাস করে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - লাল test-এর expected আর actual পড়ো।
     - বাড়তি space-এ split কী দেয়?
     - ছোট হাতের অক্ষর?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("");
}

module.exports = { initials };
