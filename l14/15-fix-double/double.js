/* ── Sapelume · l14/15-fix-double ────────────────────────
   কাজ: দ্বিগুণ হয় না
   কী করবে: doubled(list) সব value দ্বিগুণ করা নতুন তালিকা ফেরত দেওয়ার কথা;
   কিন্তু ফেরত আসে আগের মতোই। আসল তালিকা বদলাবে না।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - doubled([1, 2]) ডেকে দেখো।
     - for…of-এর কৌটা বদলালে কী হয়?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function doubled(list) {
  for (let n of list) {
    n = n * 2;
  }
  return list;
}
