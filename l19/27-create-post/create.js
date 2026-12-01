/* ── Sapelume · l19/27-create-post ───────────────────────
   কাজ: POST: নতুন post পাঠানো
   কী করবে: createPost(post): https://jsonplaceholder.typicode.com/posts-এ
   POST, body-তে JSON.stringify(post), header "Content-Type":
   "application/json"।
   ধাপ:
     1. fetch(url, { method: "POST", headers: { … }, body: JSON.stringify(post)
     })
     2. res.ok যাচাই, তারপর await res.json()।
     3. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     4. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const API = "https://jsonplaceholder.typicode.com";

// ✏️ এখান থেকে তোমার code লেখো
// async function createPost(post)

module.exports = {};
