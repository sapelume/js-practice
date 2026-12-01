/* ── Sapelume · l19/31-fix-settled ───────────────────────
   কাজ: একজন নেই বলে সবাই হারায়
   কী করবে: friendNames(ids): { names: [পাওয়া নামগুলো], missing: [না পাওয়া
   id] }। এখন একজন না পেলেই সবার নাম হারায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - allSettled প্রতিটার জন্য { status, value } বা { status, reason } দেয়।
     - results.forEach((r, i) => …): i দিয়ে id।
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

async function friendNames(ids) {
  try {
    const users = await Promise.all(ids.map((id) => getUser(id)));
    return { names: users.map((u) => u.name), missing: [] };
  } catch {
    return { names: [], missing: ids };
  }
}

module.exports = { friendNames };
