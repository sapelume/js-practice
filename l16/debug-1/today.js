/* ── Sapelume · l16/debug-1 ──────────────────────────────
   কাজ: আজকের তালিকা খালি, অথচ কাজ আছে
   কী করবে: todayList(tasks) বাকি কাজগুলোর "☐ বাজার করা" আকারের লেখা দেবে।
   কিন্তু আসছে খালি array, আর কখনো [undefined]। দুটো গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - শিকলের ক্রম দেখো: map-এর পরে হাতে কী?
     - map-এর arrow কিছু ফেরত দিচ্ছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function todayList(tasks) {
  return tasks
    .map((t) => {
      `☐ ${t.title}`;
    })
    .filter((t) => !t.done);
}
