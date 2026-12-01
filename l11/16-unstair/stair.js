/* ── Sapelume · l11/16-unstair ───────────────────────────
   কাজ: চ্যালেঞ্জ: সিঁড়ি ভেঙে guard
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const name = input("name", "সুমি আপা");
const boxes = input("boxes", 2);

if (name.trim() !== "") {
  if (boxes >= 1 && boxes <= 20) {
    console.log("অর্ডার নেওয়া হলো");
  } else {
    console.error("বক্স এক থেকে বিশের মধ্যে হতে হবে");
    process.exit(1);
  }
} else {
  console.error("নাম দিতে হবে");
  process.exit(1);
}
