/* ── Sapelume · l21/13-refactor ──────────────────────────
   কাজ: আচরণ একই, ভেতর পরিষ্কার
   কী করবে: report.js চলে, কিন্তু পড়া কঠিন: var, এক অক্ষরের নাম, একই হিসাব
   দুবার, জাদুর সংখ্যা 0.05, if-এর ভেতরে if।
   ধাপ:
     1. আগে node --test l21/13-refactor/report-tests.js (মূল js-practice folder
     থেকে) চালাও: সবুজ। প্রতিটা ছোট বদলের পরে আবার চালাও।
     2. নাম বদল (VS Code-এ নামের উপর F2; Mac-এ কখনো Fn + F2): o → orders, t →
     total।
     3. একই হিসাব দুবার → lineTotal(order); শেষে module.exports = { report,
     lineTotal }; (test lineTotal-ও ডাকে)।
     4. 0.05 → const VAT_RATE = 0.05;
     5. if-এর ভেতরে if → filter; প্রতিটা order-এর লাইন map দিয়ে বানিয়ে "\n"
     দিয়ে join, শেষে মোট-এর লাইন। var → const/let।
     6. npm run test:l21।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function report(o) {
  var t = 0;
  var s = "";
  for (var i = 0; i < o.length; i++) {
    if (o[i].q > 0) {
      if (o[i].p > 0) {
        t = t + o[i].p * o[i].q + Math.round(o[i].p * o[i].q * 0.05);
        s = s + o[i].n + ": " + (o[i].p * o[i].q + Math.round(o[i].p * o[i].q * 0.05)) + " টাকা\n";
      }
    }
  }
  return s + "মোট: " + t + " টাকা";
}

// ✏️ এখান থেকে তোমার code লেখো
module.exports = { report };
