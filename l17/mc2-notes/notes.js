/* ── Sapelume · l17/mc2-notes ────────────────────────────
   কাজ: Mini code 2: terminal-এর নোট
   কী করবে: notes.js: node notes.js add "<লেখা>" দেখায় নোট যোগ হলো: <লেখা>;
   count দেখায় নমুনা নোটের সংখ্যা (শুরুতে 2টা আছে); list প্রতিটা নোট 1. …
   আকারে; অচেনা command-এ চেনা command: add, list, count।
   ধাপ:
     1. const [command, ...rest] = process.argv.slice(2);
     2. নমুনা: const notes = ["দুধ আনা", "বিল দেওয়া"];
     3. switch (command); add-এ rest.join(" ")।
     4. npm run test:l17।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// command, তারপর switch
