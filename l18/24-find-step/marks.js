/* ── Sapelume · l18/24-find-step ─────────────────────────
   কাজ: চ্যালেঞ্জ: কোন ধাপে গোলমাল?
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const raw = ["  রহিম,72 ", "করিম,  65", "নীলা,অনুপস্থিত", " সুমি ,88"];

const step1 = raw.map((s) => s.trim());
const step2 = step1.map((s) => s.split(","));
const step3 = step2.map(([name, marks]) => ({ name: name.trim(), marks: Number(marks) }));
const step4 = step3.filter((s) => s.marks !== NaN);

const avg = step4.reduce((sum, s) => sum + s.marks, 0) / step4.length;
console.log(step4.map((s) => s.name).join(", "));
console.log(`গড়: ${avg}`);
