/* ── Sapelume · l09/13-rename ────────────────────────────
   কাজ: F2 দিয়ে পরিষ্কার নাম
   কী করবে: x, y, a নামগুলো বদলে পরিষ্কার নাম দাও: orders, pricePerBox,
   dueAmount। Output বদলাবে না।
   ধাপ:
     1. bill.js চালাও, output দেখো।
     2. x-এর ওপর cursor রেখে F2 (বা right-click → Rename Symbol), নতুন নাম
     orders।
     3. একইভাবে y → pricePerBox, a → dueAmount।
     4. node l09/13-rename/bill.js চালিয়ে দেখো output আগের মতোই, তারপর npm run
     test:l09। output আগের মতোই লাইন শুরু থেকেই সবুজ থাকে; নাম বদলানো হয়েছে
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l09
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
let x = 25;
const y = 120;
let a = 600;
console.log("অর্ডার:", x, "দাম:", y, "বাকি:", a);
