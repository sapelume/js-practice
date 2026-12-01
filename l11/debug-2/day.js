/* ── Sapelume · l11/debug-2 ──────────────────────────────
   কাজ: মেনু বোর্ড পাগল হয়ে গেছে
   কী করবে: দিনের নম্বর (1 = শনি, 2 = রবি, 3 = সোম) থেকে মেনু দেখানোর কথা।
   কিন্তু কখনো দুই লাইন আসে, কখনো সবসময় "ডাল ভাত"।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কয়েকটা value দিয়ে চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const dayNo = input("dayNo", 1);

switch (dayNo) {
  case 1:
    console.log("খিচুড়ি");
  case 2:
    console.log("মুরগি ভাত");
    break;
  case "3":
    console.log("মাছ ভাত");
    break;
  default:
    console.log("ডাল ভাত");
}
