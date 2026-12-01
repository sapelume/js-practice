/* ── Sapelume · l19/mc2-notes ────────────────────────────
   কাজ: Mini code 2: নোট যা থেকে যায়
   কী করবে: Lesson 17-এর নোটের command, এবার file-এ রাখা। node notes.js add
   <লেখা>, list, clear।
   ধাপ:
     1. const FILE = process.env.NOTES_FILE ?? "notes.json";
     2. load(): readFile + JSON.parse; ENOENT → []।
     3. async function main(), শেষে main();
     4. add আর clear-এর পরে writeFile।
     5. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// add, list, clear; নোট file-এ থাকে
