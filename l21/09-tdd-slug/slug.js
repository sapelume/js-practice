/* ── Sapelume · l21/09-tdd-slug ──────────────────────────
   কাজ: লাল → সবুজ → গোছানো
   কী করবে: slug-tests.js-এ 4টা test আগে থেকেই লেখা (লাল)। একটা একটা করে সবুজ
   করো: slug.js-এ slugify(text)। প্রতিটা test সবুজ করার পরে code গোছাও, test
   সবুজ রেখে।
   ধাপ:
     1. node --test l21/09-tdd-slug/slug-tests.js (মূল js-practice folder
     থেকে): 4টাই লাল (code নেই)।
     2. প্রথম test-এর জন্য সবচেয়ে সহজ code: text.toLowerCase()। সবুজ।
     3. পরের test: space → dash। তারপর অনেক space, তারপর চিহ্ন। আটকালে card-এর
     slugify দেখো, কিন্তু একবারে পুরোটা বসিও না: একটা test সবুজ করে পরেরটায়
     4. সব সবুজ হলে গোছাও: আলাদা লাইন, পরিষ্কার নাম; test আবার চালাও।
     5. module.exports = { slugify }; শেষে থাকবে।
     6. npm run test:l21।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function slugify(text) {
  // লাল → সবুজ → গোছানো
}

// ✏️ এখান থেকে তোমার code লেখো
module.exports = { slugify };
