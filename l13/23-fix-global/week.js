/* ── Sapelume · l13/23-fix-global ────────────────────────
   কাজ: সপ্তাহের মোট উল্টাপাল্টা
   কী করবে: dayTotal(boxes) চুপচাপ বাইরের total বদলে দেয়, তাই সপ্তাহের হিসাব
   ভুল। dayTotal এমন করো যেন বাইরের কিছু না ছোঁয়, শুধু boxes * 120 return
   করে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, কত আসে?
     - dayTotal-এর ভেতরে কোন কৌটা বদলাচ্ছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
let total = 0;

function dayTotal(boxes) {
  total = boxes * 120;
  return total;
}

const monday = dayTotal(7);
const tuesday = dayTotal(5);
total += monday;
total += tuesday;
console.log(`সপ্তাহের মোট ${total} টাকা`);
