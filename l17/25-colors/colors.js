/* ── Sapelume · l17/25-colors ────────────────────────────
   কাজ: রঙিন তালিকা (picocolors)
   কী করবে: কাজের তালিকা রঙে: জরুরি লাল (pc.red), শেষ হওয়া সবুজ (pc.green),
   বাকি সাধারণ। প্রতিটা লাইন "[জরুরি] বাজার করা", "[শেষ] রান্না" বা শুধু
   title।
   ধাপ:
     1. মূল js-practice folder-এ একবার npm install (package.json-এ picocolors
     আছে)।
     2. const pc = require("picocolors");
     3. প্রতিটা task-এর জন্য ঠিক লেবেল আর রঙ বেছে console.log।
     4. node l17/25-colors/colors.js চালিয়ে রঙ দেখো। (test রঙ ছাড়া লেখা
     মেলায়।)
     5. npm run test:l17।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const tasks = [
  { title: "বাজার করা", urgent: true, done: false },
  { title: "রান্না", urgent: false, done: true },
  { title: "হিসাব মেলানো", urgent: false, done: false },
];

// picocolors দিয়ে দেখাও
