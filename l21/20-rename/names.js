/* ── Sapelume · l21/20-rename ────────────────────────────
   কাজ: চ্যালেঞ্জ: নাম দিয়ে বোঝাও
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function f(a, b) {
  const c = a.filter((d) => !d.done);
  const e = c.filter((d) => d.priority === b);
  const g = e.map((d) => d.title);
  return { count: g.length, titles: g };
}

// ✏️ এখান থেকে তোমার code লেখো
module.exports = { f };
