/* ── Sapelume · l19/18-fix-try-await ─────────────────────
   কাজ: try দেখতেই পেল না
   কী করবে: loadName(id): নাম, user না থাকলে "অজানা", অন্য error আবার throw।
   এখন ভুল user-এ catch চলেই না (Promise reject হয়), আর ঠিক হলেও সব error
   চুপ করায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - try-এর ভেতরে await আছে?
     - catch কি শুধু NotFoundError সামলায়?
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

async function loadName(id) {
  try {
    return getUser(id).then((user) => user.name);
  } catch (error) {
    return "অজানা";
  }
}

module.exports = { loadName };
