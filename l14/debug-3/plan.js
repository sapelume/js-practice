/* ── Sapelume · l14/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: আজকের পরিকল্পনা আসল তালিকা নষ্ট করে
   কী করবে: planDay(tasks, urgent) আসল তালিকা না ছুঁয়ে, সামনে জরুরি কাজ
   বসানো আর শেষে "হিসাব" যোগ করা নতুন তালিকা দেবে; firstThree(tasks) প্রথম
   তিনটার কপি দেবে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - ডাকার আগে আর পরে আসল তালিকা দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function planDay(tasks, urgent) {
  const plan = tasks;
  plan.unshift(urgent);
  plan.push("হিসাব");
  return plan;
}

function firstThree(tasks) {
  return tasks.splice(0, 3);
}
