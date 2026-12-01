/* ── Sapelume · l21/mc3-refactor-stats ───────────────────
   কাজ: Mini code 3: stats গোছাও
   কী করবে: task-manager-এর পুরোনো s(t) refactor করো: নাম stats(tasks)
   (export), ===, দুটো loop-এর জায়গায় filter, template literal। output
   হুবহু একই।
   ধাপ:
     1. আগে পুরোনো output লিখে রাখো (নিচের টেবিল)।
     2. একটা ছোট বদল, চালাও, মেলাও।
     3. npm run test:l21।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function s(t) {
  let a = 0;
  let b = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i].done == true) a++;
  }
  for (let i = 0; i < t.length; i++) {
    if (t[i].done == false) b++;
  }
  let p = 0;
  if (t.length > 0) p = Math.round((a / t.length) * 100);
  return "মোট " + t.length + ", শেষ " + a + ", বাকি " + b + " (" + p + "%)";
}

// ✏️ এখান থেকে তোমার code লেখো
module.exports = { s };
