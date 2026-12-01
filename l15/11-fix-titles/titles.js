/* ── Sapelume · l15/11-fix-titles ────────────────────────
   কাজ: সব title আসে undefined
   কী করবে: titles(tasks) সব কাজের title-এর array দেবে। কিন্তু আসছে
   [undefined]-এর মতো অদ্ভুত কিছু। গোলমাল ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - tasks.title কী? tasks তো array।
     - প্রতিটা object থেকে title নাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function titles(tasks) {
  const list = [];
  list.push(tasks.title);
  return list;
}
