/* ── Sapelume · l21/debug-2 ──────────────────────────────
   কাজ: Debug 2: গোছানোর পরে ভুল
   কী করবে: refactor-এর পরে দুটো আচরণ বদলে গেছে আর একটা নাম ভুল। আগের মতো
   করো: 5-এর কম হলে কম; নামের ক্রমে; কিছু না থাকলে সব ঠিক আছে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - সীমানা: ঠিক 5 কি কম?
     - ক্রম?
     - খালি হলে কোন লেখা?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const LIMIT = 5;

function lowItems(stock) {
  return Object.entries(stock)
    .filter(([, qty]) => qty <= LIMIT)
    .map(([name]) => name);
}

function restockLine(stock) {
  const low = lowItems(stock);
  return low === [] ? "সব ঠিক আছে" : `কিনতে হবে: ${low.join(", ")}`;
}

module.exports = { lowItems, restockLine };
