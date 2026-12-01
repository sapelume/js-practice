/* ── Sapelume · l19/30-all ───────────────────────────────
   কাজ: একসাথে পাঠাও
   কী করবে: getUsers(ids): সব id-র user একসাথে আনো (Promise.all), ফল দেওয়া
   id-এর ক্রমে ([3, 1, 2] দিলে আগে 3-এর user)। getUser দেওয়া আছে।
   ধাপ:
     1. ids.map((id) => getUser(id)): একসাথে Promise-এর array।
     2. return await Promise.all(…)
     3. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     4. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const API = "https://jsonplaceholder.typicode.com";

async function getUser(id) {
  const res = await fetch(`${API}/users/${id}`);
  // 404 বা 500-এ fetch নিজে error দেয় না; নিজে দেখতে হয়
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

// ✏️ এখান থেকে তোমার code লেখো
// async function getUsers(ids)

module.exports = {};
