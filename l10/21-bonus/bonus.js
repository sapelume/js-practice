/* ── Sapelume · l10/21-bonus ─────────────────────────────
   কাজ: 21 বক্সের bug সারাও
   কী করবে: Form থেকে আসা "2"-এর সাথে বোনাস 1 যোগ করলে 3 হওয়ার কথা, কিন্তু
   আসছে 21। সারাও।
   ধাপ:
     1. node l10/21-bonus/bonus.js চালাও, দেখো কী আসে (মোট বক্স: 21)।
     2. Number() দিয়ে fromForm-কে সংখ্যা বানিয়ে তারপর যোগ করো: fromForm +
     bonus-এর জায়গায় Number(fromForm) + bonus।
     3. আবার চালাও (মোট বক্স: 3 আসবে), তারপর npm run test:l10।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l10
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const fromForm = "2";
const bonus = 1;
console.log("মোট বক্স:", fromForm + bonus);
