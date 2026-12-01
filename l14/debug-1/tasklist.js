/* ── Sapelume · l14/debug-1 ──────────────────────────────
   কাজ: কাজ মুছতে গিয়ে সব মুছে যায়
   কী করবে: removeTask(tasks, title) শুধু ওই কাজটা মুছে null দেবে, না পেলে
   "এই নামে কোনো কাজ নেই"।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রথম কাজ, তারপর মাঝের কাজ মুছে দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function removeTask(tasks, title) {
  const index = tasks.indexOf(title);
  if (!index) return "এই নামে কোনো কাজ নেই";
  tasks.splice(index);
  return null;
}
