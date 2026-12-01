/* ── Sapelume · l11/15-fix-no-exit ───────────────────────
   কাজ: দারোয়ান বকে, কিন্তু ঢুকতেও দেয়
   কী করবে: ভুল বক্সে বার্তা আসে, কিন্তু তার পরেও "অর্ডার নেওয়া হলো" print
   হয়, আর exit code 0। সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - boxes 0 দিয়ে node l11/15-fix-no-exit/noexit.js চালাও, তারপর echo $?।
     - Guard-এর দুটো কাজ কী কী?
     - npm run test:l11 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const boxes = input("boxes", 0);

if (boxes < 1 || boxes > 20) {
  console.error("বক্স এক থেকে বিশের মধ্যে হতে হবে");
}

console.log("অর্ডার নেওয়া হলো");
