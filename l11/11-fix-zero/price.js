/* ── Sapelume · l11/11-fix-zero ──────────────────────────
   কাজ: শূন্য টাকার মিষ্টি "দাম দেওয়া হয়নি"!
   কী করবে: Free মিষ্টির দাম শূন্য টাকা, কিন্তু program বলছে দাম দেওয়া
   হয়নি। এমনভাবে ঠিক করো যাতে শুধু null/undefined হলে "দাম দেওয়া হয়নি"
   আসে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - price 0, null, 120 দিয়ে চালাও (input-এর দ্বিতীয় value বদলে)।
     - !price কেন 0-কে ধরছে?
     - ঠিক যা জানতে চাও, তা-ই জিজ্ঞেস করো।
     - npm run test:l11 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const price = input("price", 0);

if (!price) {
  console.log("দাম দেওয়া হয়নি");
} else {
  console.log(`দাম: ${price} টাকা`);
}
