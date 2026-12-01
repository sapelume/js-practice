/* ── Sapelume · l12/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: রিপোর্টের ছক
   কী করবে: প্রতিটা দিনের জন্য এক লাইনে দিন <d>: তারপর সেদিনের বক্স-চিহ্ন (#,
   দিন নম্বর যতটা), কিন্তু শুক্রবার (দিন 7) বাদ। File-এ তিন রকম গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - ছোট days দিয়ে চালিয়ে README-র সাথে মেলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const days = input("days", 10);

let line = "";
for (let d = 1; d <= days; d++) {
  if (d === 7) {
    break;
  }
  for (let k = 1; k < d; k++) {
    line += "#";
  }
  console.log(`দিন ${d}: ${line}`);
}
