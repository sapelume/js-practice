/* ── Sapelume · l14/10-fix-indexof ───────────────────────
   কাজ: প্রথম customer-কে "নেই" বলে
   কী করবে: isRegistered(list, name) থাকলে "নিবন্ধিত", না থাকলে "নতুন"
   দেওয়ার কথা। কিন্তু তালিকার প্রথম জনকে "নতুন" বলে। সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রথম জনকে দিয়ে ডেকে দেখো।
     - Lesson 11-এর falsy।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function isRegistered(list, name) {
  if (list.indexOf(name)) return "নিবন্ধিত";
  return "নতুন";
}
