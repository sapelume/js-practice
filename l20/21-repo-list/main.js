/* ── Sapelume · l20/21-repo-list ─────────────────────────
   কাজ: GitHub থেকে তালিকা
   কী করবে: https://api.github.com/users/rina/repos?sort=updated&per_page=6
   থেকে repo এনে #repo-list-এ প্রতিটার জন্য একটা li বানাও: a (নাম, href =
   html_url) আর p (description, না থাকলে বিবরণ নেই)।
   ধাপ:
     1. async function loadRepos() { … } তারপর loadRepos();
     2. res.ok না হলে throw new Error("HTTP " + res.status)
     3. createElement আর textContent (description-এ HTML থাকতে পারে!)
     4. পুরোটা try/catch-এ। message হুবহু brief-এর মতো (guide-এর লম্বা message
     নয়)।
     5. npm run test:l20।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// loadRepos()
