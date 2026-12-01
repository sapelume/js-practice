/* ── Sapelume · l19/03-fix-later ─────────────────────────
   কাজ: দাম আসার আগেই দেখানো
   কী করবে: দাম আসে 100 ms পরে (যেন দোকান থেকে খবর), কিন্তু code সাথে সাথে
   দেখায়: undefined, NaN। দেখানোর লাইনগুলো ঠিক জায়গায় সরাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l19/03-fix-later/price.js চালাও; কেন undefined?
     - দাম কখন বসে? যে কাজ দামের উপর নির্ভর করে, সেটা কোথায় রাখতে হবে?
     - console.log দুটো setTimeout-এর callback-এর ভেতরে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
let price;
setTimeout(() => {
  price = 120;
}, 100);

console.log(`দাম: ${price} টাকা`);
console.log(`ভ্যাট সহ: ${price * 1.05} টাকা`);
