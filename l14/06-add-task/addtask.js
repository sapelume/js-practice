/* ── Sapelume · l14/06-add-task ──────────────────────────
   কাজ: addTask, যাচাই আর সীমা সহ
   কী করবে: addTask(tasks, title): validateTitle (দেওয়া আছে) ভুল দিলে সেই
   বার্তা ফেরত; তালিকায় আগেই 20টা থাকলে "আজ আর কাজ যোগ করা যাবে না"; নইলে
   trim করে শেষে যোগ আর null।
   ধাপ:
     1. আগে যাচাই, তারপর সীমা, তারপর push।
     2. Test।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function validateTitle(title) {
  const t = title.trim();
  if (t === "") return "title খালি রাখা যাবে না";
  if (t.length < 3) return "title অন্তত 3 অক্ষরের হতে হবে";
  if (t.length > 60) return "title 60 অক্ষরের মধ্যে রাখো";
  return null;
}

// addTask(tasks, title)
