/* ── Sapelume · l21/14-fix-refactor ──────────────────────
   কাজ: গোছাতে গিয়ে ভাঙল
   কী করবে: কেউ price.js গুছিয়েছে, কিন্তু আচরণ বদলে গেছে (দুটো ভুল)। node
   --test l21/14-fix-refactor/price-tests.js চালাও, লাল দেখো, refactor-এর ভুল
   সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - লাল test-এর expected বনাম actual।
     - সীমানা: 1 কি এখনো চলে?
     - ফলের লেখায় কোন variable?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const MIN_QTY = 1;

function parseQty(text) {
  const qty = Number(text);
  if (!Number.isInteger(qty) || qty <= MIN_QTY) return null;
  return qty;
}

function linePrice(price, qtyText) {
  const qty = parseQty(qtyText);
  if (qty === null) return "ভুল পরিমাণ";
  return `${qty} × ${price} = ${qty * qty} টাকা`;
}

module.exports = { parseQty, linePrice };
