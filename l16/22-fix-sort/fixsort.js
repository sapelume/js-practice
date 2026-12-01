/* ── Sapelume · l16/22-fix-sort ──────────────────────────
   কাজ: 1000 টাকা কেন সবার আগে?
   কী করবে: ranked(scores) বেশি থেকে কম নম্বর সাজানো নতুন array দেবে, আর আসল
   তালিকা বদলাবে না। কিন্তু 100 আসে 95-এর পরে, আর আসল তালিকাও বদলে যায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - terminal-এ চালাও: node -e "console.log([95, 100, 9, 40].sort())"। output
     [ 100, 40, 9, 95 ]: সংখ্যা সাজেনি, লেখার ক্রমে এসেছে।
     - তুলনার function দাও।
     - আসলটা বাঁচাতে toSorted। npm run test:l16 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function ranked(scores) {
  return scores.sort().reverse();
}
