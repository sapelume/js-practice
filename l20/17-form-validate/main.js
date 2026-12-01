/* ── Sapelume · l20/17-form-validate ─────────────────────
   কাজ: Form-এর নিজের যাচাই
   কী করবে: submit-এ page reload নয় (preventDefault)।
   ধাপ:
     1. আগে index.html খুলে id দেখো: #signup, #name-error, #email-error,
     #status। তারপর const form = document.querySelector("#signup"); আর
     2. const data = new FormData(form); তারপর data.get("name")।
     3. প্রতিটা ঘরের message textContent দিয়ে।
     4. email-এর নিয়ম: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); message হুবহু
     ঠিক email দাও (guide-এর লম্বা message নয়)।
     5. npm run test:l20।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// submit-এ যাচাই
