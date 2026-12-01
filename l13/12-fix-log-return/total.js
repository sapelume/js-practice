/* ── Sapelume · l13/12-fix-log-return ────────────────────
   কাজ: মোট NaN কেন?
   কী করবে: রিনার দুই রকম বক্সের মোট NaN আসছে, আর মাঝে বাড়তি লাইন। logPrice
   ঠিক করো যেন দাম return করে (দেখায় না)। শেষে শুধু এক লাইন: মোট 660 টাকা।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, কী আসে দেখো।
     - console.log বনাম return।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function logPrice(boxes, price) {
  console.log(boxes * price);
}

const total = logPrice(3, 120) + logPrice(2, 150);
console.log(`মোট ${total} টাকা`);
