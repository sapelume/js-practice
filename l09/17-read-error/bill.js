/* ── Sapelume · l09/17-read-error ────────────────────────
   কাজ: Error চার ধাপে পড়ো, তারপর ঠিক করো
   কী করবে: bill.js চালালে error আসে। আগে error.txt-এ লেখো error-এর ধরন আর
   লাইন নম্বর, তারপর code ঠিক করো।
   ধাপ:
     1. node l09/17-read-error/bill.js চালাও।
     2. error.txt-এ # দিয়ে শুরু লাইনের নিচে দুই লাইন লেখো। প্রথম লাইনে
     error-এর ধরন (যে শব্দ Error দিয়ে শেষ হয়, যেমন XxxError), দ্বিতীয় লাইনে
     3. customer-এর একটা const বানাও (value "করিম ভাই"), ব্যবহারের লাইনের আগে,
     যাতে error চলে যায়।
     4. আবার চালাও, তারপর npm run test:l09।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l09
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
console.log("বিল শুরু");
console.log(customer);
console.log("বিল শেষ");
