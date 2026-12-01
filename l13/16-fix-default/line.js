/* ── Sapelume · l13/16-fix-default ───────────────────────
   কাজ: Default উল্টো জায়গায়
   কী করবে: taskLine("বাজার করা") দেওয়ার কথা "বাজার করা (medium)", কিন্তু
   আসছে উল্টাপাল্টা। আর ঠিক title-এও validate ভুল বলে। দুটো ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - taskLine("বাজার করা") আর validate("বাজার করা") চালিয়ে দেখো।
     - Default কোন parameter-এ, কোন জায়গায়?
     - শেষে কী return হয়?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function taskLine(priority = "medium", title) {
  return `${title} (${priority})`;
}

function validate(title) {
  if (title.trim() === "") return "খালি";
  if (title.trim().length < 3) return "ছোট";
  return "ঠিক নেই";
}

console.log(taskLine("বাজার করা"));
console.log(validate("বাজার করা"));
