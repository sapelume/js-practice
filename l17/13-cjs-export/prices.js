/* ── Sapelume · l17/13-cjs-export ────────────────────────
   কাজ: এক file থেকে আরেক file-এ
   কী করবে: prices.js-এ দুটো function আছে, কিন্তু বাইরে দেওয়া হয়নি।
   module.exports দিয়ে দাও, যাতে main.js চলে।
   ধাপ:
     1. main.js পড়ো (বদলাবে না): কোন দুটো নাম চাইছে?
     2. prices.js-এর শেষে module.exports = { withVat, formatTaka };
     3. node l17/13-cjs-export/main.js চালাও।
     4. npm run test:l17।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const VAT = 0.05;

function withVat(price) {
  return Math.round(price * (1 + VAT));
}

function formatTaka(n) {
  return `${n} টাকা`;
}

// এখানে বাইরে দাও (module.exports)
