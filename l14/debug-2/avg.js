/* ── Sapelume · l14/debug-2 ──────────────────────────────
   কাজ: গড়ের হিসাবে NaN আর অদ্ভুত সংখ্যা
   কী করবে: average(list) এক ঘর দশমিকে গড় দেবে, খালি হলে null। কিন্তু আসছে
   অদ্ভুত বড় সংখ্যা, আর খালি তালিকায় NaN। দুটো গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - average([10, 20]) আর average([]) ডেকে দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function average(list) {
  let sum = 0;
  for (const n in list) {
    sum += n;
  }
  return Math.round((sum / list.length) * 10) / 10;
}
