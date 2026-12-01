/* ── Sapelume · l11/07-fix-order ─────────────────────────
   কাজ: ভুল ক্রম, ভুল কিনারা
   কী করবে: ব্যাগের নিয়ম লেখা আছে, কিন্তু 6 বক্সে "ছোট ব্যাগ" আসে আর 9 বক্সে
   "মাঝারি"। কোনো error নেই। ক্রম আর কিনারা ঠিক করো (নিয়ম Topic 2-এর
   05-bag-এর মতোই)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কয়েকটা value দিয়ে চালাও: কোনটা ভুল জায়গায় পড়ছে?
     - প্রথম প্রশ্নটা কি সবসময় সত্যি হয়ে যাচ্ছে?
     - > আর >= মেলাও।
     - npm run test:l11 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 6);

if (boxes >= 1) {
  console.log("ছোট ব্যাগ");
} else if (boxes >= 4) {
  console.log("মাঝারি ব্যাগ");
} else if (boxes > 9) {
  console.log("বড় ঝুড়ি");
} else {
  console.log("বক্সের সংখ্যা ঠিক নয়");
}
