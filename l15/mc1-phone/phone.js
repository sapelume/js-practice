/* ── Sapelume · l15/mc1-phone ────────────────────────────
   কাজ: Mini code: নাম দিয়ে ফোন নম্বর
   কী করবে: findPhone(contacts, name): name মিললে "নীলা: 01711111111", না
   মিললে "নীলা নামে কেউ নেই"। যে name খুঁজছ, সেটা trim করে তুলনা (" নীলা "
   হবে "নীলা")।
   ধাপ:
     1. loop দিয়ে খোঁজো।
     2. destructuring: for (const { name: n, phone } of contacts)। (name: n
     মানে ঘরের name তোমার n variable-এ আসে; Topic 6, ধাপ ১)।
     3. Test।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// findPhone(contacts, name)
