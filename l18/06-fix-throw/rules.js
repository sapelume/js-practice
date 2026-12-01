/* ── Sapelume · l18/06-fix-throw ─────────────────────────
   কাজ: বাঁশি বাজেনি
   কী করবে: দুটো function-এ ভুল input-এ লাল বাতি জ্বলার কথা, কিন্তু একটা
   কিছুই থামায় না, আরেকটা Error নয় এমন জিনিস ছোঁড়ে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - return new Error আর throw new Error-এর পার্থক্য?
     - throw "লেখা"-এ name বা stack থাকে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function setPriority(task, priority) {
  const allowed = ["low", "medium", "high"];
  if (!allowed.includes(priority)) {
    return new Error("ভুল");
  }
  task.priority = priority;
  return task;
}

function setTitle(task, title) {
  if (title.trim() === "") throw "খালি নাম";
  task.title = title;
  return task;
}
