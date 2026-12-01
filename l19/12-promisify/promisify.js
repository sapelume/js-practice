/* ── Sapelume · l19/12-promisify ─────────────────────────
   কাজ: চ্যালেঞ্জ: callback থেকে Promise
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// পুরোনো callback-এর function (বদলাবে না)
const users = { 1: "রিনা", 2: "করিম" };
function getUserCb(id, callback) {
  setTimeout(() => {
    if (users[id]) callback(null, { id, name: users[id] });
    else callback(new Error(`user ${id} পাওয়া যায়নি`));
  }, 20);
}

// ✏️ এখান থেকে তোমার code লেখো
// getUserP(id), nameOrNull(id)

module.exports = {};
