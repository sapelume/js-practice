/* ── Sapelume · l19/25-get-user ──────────────────────────
   কাজ: প্রথম fetch
   কী করবে: getUser(id): https://jsonplaceholder.typicode.com/users/<id> থেকে
   user (object)। res.ok না হলে throw new Error(HTTP ${res.status})।
   ধাপ:
     1. const res = await fetch(${API}/users/${id});
     2. if (!res.ok) throw new Error(…)
     3. return await res.json();
     4. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     5. (নিজে চালিয়ে দেখতে চাইলে: মূল folder থেকে node -e
     "require('./l19/25-get-user/api.js').getUser(1).then(console.log)", net
     6. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const API = "https://jsonplaceholder.typicode.com";

// ✏️ এখান থেকে তোমার code লেখো
// async function getUser(id)

module.exports = {};
