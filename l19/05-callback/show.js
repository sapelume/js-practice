/* ── Sapelume · l19/05-callback ──────────────────────────
   কাজ: কাজ শেষে ডেকো
   কী করবে: show.js: node show.js <id> দেখায় নাম: <name>; user না থাকলে ভুল:
   <message>। db.js-এর getUser(id, callback) ব্যবহার করো (callback পায়
   (error, user))।
   ধাপ:
     1. const { getUser } = require("./db.js");
     2. const id = Number(process.argv[2]); (node l19/05-callback/show.js 1-এর
     শেষের 1), তারপর getUser(id, (error, user) => { … })
     3. প্রথম লাইনেই if (error): message দেখাও, return।
     4. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// getUser দিয়ে নাম দেখাও
