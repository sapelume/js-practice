/* ── Sapelume · l13/28-make-pure ─────────────────────────
   কাজ: চ্যালেঞ্জ: অশুদ্ধ function-কে pure বানাও
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
let total = 1000;
let percent = 10;

function applyDiscount() {
  total = total - (total * percent) / 100;
  console.log(total);
}

applyDiscount();
