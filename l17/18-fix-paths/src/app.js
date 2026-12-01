/* ── Sapelume · l17/18-fix-paths ─────────────────────────
   কাজ: File সরালে পথ বদলায়
   কী করবে: Code src/-এ সরানো হয়েছে, কিন্তু src/app.js-এর require-এর পথ
   পুরোনো রয়ে গেছে। ঠিক করো, যাতে node src/app.js চলে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l17/18-fix-paths/src/app.js চালাও (মূল js-practice folder থেকে);
     Cannot find module কোন file-এর জন্য?
     - app.js আর task.js এখন একই folder-এ; package.json এক ধাপ উপরে।
     - দুটো পথ ঠিক করো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { Task } = require("./src/task.js");
const pkg = require("./package.json");

console.log(`${pkg.name} v${pkg.version}`);
console.log(new Task("বাজার করা").title);
