/* ── Sapelume · l15/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: save করতে গিয়ে আসল তালিকা নষ্ট
   কী করবে: prepareSave(tasks) file-এ রাখার জন্য JSON লেখা দেবে, যেখানে শেষ
   হওয়া কাজের doneAt বাদ; আর summaryFrom(text) সেই লেখা থেকে "2টা কাজ" দেবে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - ডাকার আগে আর পরে আসল তালিকা দেখো।
     - summaryFrom-এ text-এর length কী গোনে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function prepareSave(tasks) {
  const copy = tasks;
  for (const task of copy) {
    delete task.doneAt;
  }
  return JSON.stringify(copy);
}

function summaryFrom(text) {
  return `${text.length}টা কাজ`;
}
