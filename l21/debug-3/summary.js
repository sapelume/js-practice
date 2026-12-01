/* ── Sapelume · l21/debug-3 ──────────────────────────────
   কাজ: Debug 3: AI-এর সারাংশ
   কী করবে: AI-এর summarize সাধারণ input-এ ঠিক, কিন্তু খালি তালিকায় ভাঙে,
   ভুল amount গোনে, আর আসল তালিকা এলোমেলো করে দেয়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - খালি তালিকায় কী কী ভাঙে? (ভাগ, [0].id)
     - "500" বা -20 amount?
     - sort না toSorted?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// AI লিখেছে: অর্ডারের সারাংশ (ভুল/ঋণাত্মক amount বাদ)
function summarize(orders) {
  const total = orders.reduce((sum, o) => sum + o.amount, 0);
  const average = Math.round(total / orders.length);
  const biggest = orders.sort((a, b) => b.amount - a.amount)[0].id;
  return { count: orders.length, total, average, biggest };
}

module.exports = { summarize };
