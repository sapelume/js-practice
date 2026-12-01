/* ── Sapelume · l12/19-fix-triangle ──────────────────────
   কাজ: ভাঙা ত্রিভুজ
   কী করবে: ত্রিভুজ আঁকার কথা, কিন্তু অনেক বেশি লাইন আসে আর সারিগুলো লম্বা
   হতেই থাকে। দুটো জিনিস ভুল জায়গায় আছে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - rows = 3 দিয়ে চালাও, কী আসে দেখো।
     - let line = "" কোথায় থাকা উচিত?
     - console.log(line) কোন loop-এর ভেতরে থাকা উচিত?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const rows = input("rows", 4);

let line = "";
for (let row = 1; row <= rows; row++) {
  for (let col = 1; col <= row; col++) {
    line += "*";
    console.log(line);
  }
}
