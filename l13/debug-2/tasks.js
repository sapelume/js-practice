/* ── Sapelume · l13/debug-2 ──────────────────────────────
   কাজ: কাজের লাইন: undefined, ভুল default, ভুল যাচাই
   কী করবে: taskLine("বাজার করা") দেওয়ার কথা "বাজার করা (medium)";
   percent(3, 5) → 60; check("বাজার করা") → null; check("অ") → "ছোট"। তিন রকম
   গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রতিটা function আলাদা করে ডেকে দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const taskLine = (priority = "medium", title) => `${title} (${priority})`;

const percent = (done, total) => {
  Math.round((done / total) * 100);
};

function check(title) {
  if (title.trim().length < 3) {
    console.log("ছোট");
  }
  return null;
}
