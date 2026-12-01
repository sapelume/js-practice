/* ── Sapelume · l12/11-fix-while-continue ────────────────
   কাজ: continue দিলেই আটকে যায়
   কী করবে: 0 থেকে 4, শুধু 2 বাদ দিয়ে দেখানোর কথা। কিন্তু 2-এ পৌঁছে program
   আটকে যায়। সারাও (loop while-ই থাকবে)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, আটকালে Ctrl + C।
     - continue-র পরে কোন লাইন আর চলে না?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l12
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
let i = 0;
while (i < 5) {
  if (i === 2) {
    continue;
  }
  console.log(i);
  i++;
}
