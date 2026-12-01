/* ── Sapelume · l21/16-extract ───────────────────────────
   কাজ: চ্যালেঞ্জ: লম্বা function ভাঙো
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function handle(args) {
  const tasks = [{ id: 1, title: "বাজার", done: false }, { id: 2, title: "রান্না", done: true }];
  if (args[0] === "done") {
    const n = Number(args[1]);
    if (!Number.isInteger(n) || n < 1) {
      return "ভুল: id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা";
    }
    const t = tasks.find((x) => x.id === n);
    if (!t) return `ভুল: ${n} নম্বর task নেই`;
    return `শেষ: ${t.title}`;
  } else if (args[0] === "delete") {
    const n = Number(args[1]);
    if (!Number.isInteger(n) || n < 1) {
      return "ভুল: id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা";
    }
    const t = tasks.find((x) => x.id === n);
    if (!t) return `ভুল: ${n} নম্বর task নেই`;
    return `মুছলাম: ${t.title}`;
  } else if (args[0] === "add") {
    const title = args.slice(1).join(" ").trim();
    if (title.length < 3) return "ভুল: title অন্তত 3 অক্ষর";
    return `যোগ হলো: ${title}`;
  } else {
    return "চেনা command: add, done, delete";
  }
}

// ✏️ এখান থেকে তোমার code লেখো
module.exports = { handle };
