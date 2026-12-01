/* ── Sapelume · l19/17-safe-user ─────────────────────────
   কাজ: await সহ try/catch
   কী করবে: safeName(id): user-এর নাম; user না থাকলে (NotFoundError) null;
   অন্য যেকোনো error আবার throw (চুপ করানো নয়)।
   ধাপ:
     1. async function safeName(id) { try { const user = await getUser(id);
     return user.name; } catch (error) { … } }
     2. catch-এ: if (error instanceof NotFoundError) return null; throw error;
     3. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     4. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
  }
}

const users = { 1: { id: 1, name: "রিনা" }, 2: { id: 2, name: "করিম" } };

// id 0: database বন্ধ (অচেনা error); না থাকলে NotFoundError
async function getUser(id) {
  await new Promise((resolve) => setTimeout(resolve, 20));
  if (id === 0) throw new Error("database-এর সাথে যোগাযোগ নেই");
  if (!users[id]) throw new NotFoundError(`user ${id} পাওয়া যায়নি`);
  return users[id];
}

// ✏️ এখান থেকে তোমার code লেখো
// async function safeName(id)

module.exports = {};
