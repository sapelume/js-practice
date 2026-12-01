/* ── Sapelume · l16/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: ডিসেম্বরের হিসাব জানুয়ারিতে চলে যায়
   কী করবে: monthTotal(orders, year, month) সেই মাসের (month: 1 = জানুয়ারি …
   12 = ডিসেম্বর) অর্ডারের মোট qty × price দেবে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - new Date("2026-12-05").getMonth() কত?
     - reduce-এর শুরুর value?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function monthTotal(orders, year, month) {
  return orders
    .filter((o) => {
      const d = new Date(o.date);
      return d.getUTCFullYear() === year && d.getUTCMonth() === month;
    })
    .reduce((sum, o) => sum + o.qty * o.price);
}
