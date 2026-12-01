/* ── Sapelume · l13/debug-1 ──────────────────────────────
   কাজ: রিনার রসিদ: NaN আর উল্টাপাল্টা
   কী করবে: রসিদে দেখানোর কথা 3 বক্স × 120 = 360 টাকা, 2 বক্স × 150 = 300
   টাকা, তারপর মোট 660 টাকা। কিন্তু আসছে উল্টাপাল্টা আর মোট NaN। File-এ তিন
   রকম গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালিয়ে README-র সাথে মেলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function boxPrice(boxes, price) {
  console.log(boxes * price);
}

function receiptLine(boxes, price) {
  return `${boxes} বক্স × ${price} = ${boxPrice(boxes, price)} টাকা`;
}

console.log(receiptLine(3, 120));
console.log(receiptLine(150, 2));
console.log(`মোট ${boxPrice(3, 120) + boxPrice(2)} টাকা`);
