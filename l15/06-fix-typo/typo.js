/* ── Sapelume · l15/06-fix-typo ──────────────────────────
   কাজ: শেষ করেও শেষ হয় না!
   কী করবে: reopenTask(task) আর finishTask(task) কাজটার done বদলাবে। কিন্তু
   কোনো error নেই, অথচ done বদলায় না। দুটো typo খুঁজে ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - file-এর নিচে console.log(finishTask({ title: "বাজার", done: false }));
     বসিয়ে node typo.js চালাও: অদ্ভুত নতুন ঘর এসেছে?
     - ঘরের নাম মিলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function finishTask(task) {
  task.dnoe = true;
  return task;
}

function reopenTask(task) {
  task.Done = false;
  return task;
}
