/* ── Sapelume · l11/debug-1 ──────────────────────────────
   কাজ: রাফির grade-এর program সবাইকে A+ দেয়
   কী করবে: রাফির বন্ধুরা খুশি: সবাই A+ পেয়েছে! আসলে program-এ গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কয়েকটা নম্বর দিয়ে চালাও, README-র টেবিলের সাথে মেলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const score = input("score", 72);

if (score >= 50) {
  console.log("A+");
} else if (score > 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("A");
} else if (score >= 60) {
  console.log("A-");
} else {
  console.log("F");
}
