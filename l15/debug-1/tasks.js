/* ── Sapelume · l15/debug-1 ──────────────────────────────
   কাজ: শেষ করা যায় না, অথচ error নেই
   কী করবে: completeById(tasks, id) সেই কাজের done true করে "শেষ: বাজার করা"
   দেবে; না পেলে "এমন কাজ নেই"। দুটো গোলমাল আছে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - completeById(tasks, 1) ডেকে তালিকা দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function completeById(tasks, id) {
  for (const task of tasks) {
    if (tasks.id === id) {
      task.don = true;
      return `শেষ: ${task.title}`;
    }
  }
  return "এমন কাজ নেই";
}
