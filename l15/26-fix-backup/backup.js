/* ── Sapelume · l15/26-fix-backup ────────────────────────
   কাজ: Backup নিজে নিজে বদলায়
   কী করবে: editTitle(task, title) নতুন title সহ কপি দেবে, আর আসল task থাকবে
   আগের মতো। কিন্তু ডাকার পর আসল task-ও বদলে যায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - const copy = task; কী করে?
     - নতুন বাক্স বানাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function editTitle(task, title) {
  const copy = task;
  copy.title = title;
  return copy;
}
