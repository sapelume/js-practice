/* ── Sapelume · l13/21-fix-arrows ────────────────────────
   কাজ: তীর ভাঙা
   কী করবে: এই file চালালেই error, আর ঠিক করলেও একটা ফল undefined। দুটো
   গোলমাল সারাও। শেষে দেখাবে 360 আর ৳ 120.50।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও; error-এর প্রথম লাইন পড়ো।
     - const function কখন ডাকা যায়?
     - { } থাকলে কী লাগে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
console.log(boxPrice(3, 120));

const boxPrice = (boxes, price) => boxes * price;
const taka = (paisa) => {
  `৳ ${(paisa / 100).toFixed(2)}`;
};

console.log(taka(12050));
