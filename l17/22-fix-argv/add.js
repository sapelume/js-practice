/* ── Sapelume · l17/22-fix-argv ──────────────────────────
   কাজ: যোগফল ভুল আসে
   কী করবে: node l17/22-fix-argv/add.js 5 7 দেখায় পথের লেখা আর 57। ঠিক করো:
   দেখাবে 5 + 7 = 12।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - console.log(process.argv) দিয়ে দেখো আসল সংখ্যা কোন ঘরে।
     - argv-র সব কিছু লেখা (string); যোগের আগে Number(...)।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const a = process.argv[0];
const b = process.argv[1];
console.log(`${a} + ${b} = ${a + b}`);
