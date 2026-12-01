/* ── Sapelume · l11/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: বিলের আগের যাচাই
   কী করবে: বিলের আগে যাচাইয়ের file-এ চার রকম গোলমাল: একটা =, শূন্যের ফাঁদ,
   ||-এর ফাঁদ, আর থামতে ভুলে যাওয়া guard।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কয়েকটা value দিয়ে চালাও, README-র টেবিলের সাথে মেলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 2);
const discount = input("discount", 0);
const priority = input("priority", "high");

if (boxes = 0) {
  console.error("বক্স দিতে হবে");
}

const shownDiscount = discount || 0;
if (!discount && discount !== 0) {
  console.log("ছাড় নেই");
}

if (priority !== "low" || priority !== "medium" || priority !== "high") {
  console.error("priority ঠিক নয়");
  process.exit(1);
}

console.log(`বক্স: ${boxes}`);
console.log(`ছাড়: ${shownDiscount} টাকা`);
console.log(`priority: ${priority}`);
