/* ── Sapelume · l16/debug-2 ──────────────────────────────
   কাজ: সবচেয়ে সস্তা খাবার ভুল আসে, আর মেনুর ক্রমও বদলে যায়
   কী করবে: cheapest(menu) সবচেয়ে কম দামের খাবারের নাম দেবে, আর আসল menu-এর
   ক্রম যেমন ছিল তেমন থাকবে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - [90, 1000, 120].sort() কী দেয়?
     - sort আসলটায় কী করে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function cheapest(menu) {
  const prices = menu.map((m) => m.price).sort();
  const low = prices[0];
  return menu.sort().find((m) => m.price === low).name;
}
