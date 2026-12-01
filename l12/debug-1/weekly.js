/* ── Sapelume · l12/debug-1 ──────────────────────────────
   কাজ: সপ্তাহের হিসাব: এক দিন কম, আর লম্বা output
   কী করবে: সাত দিনের বক্স যোগ করে শুধু শেষে মোট দেখানোর কথা। কিন্তু একদিন কম
   গোনে, আর প্রতিদিন একটা লাইন দেখায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালিয়ে README-র সাথে মেলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const perDay = input("perDay", 22);

let total = 0;
for (let day = 1; day < 7; day++) {
  total += perDay;
  console.log(`মোট: ${total}`);
}
