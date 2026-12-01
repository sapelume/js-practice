/* ── Sapelume · l16/18-fix-reduce ────────────────────────
   কাজ: মোট আসে NaN, আর খালি দিনে program ভাঙে
   কী করবে: totalQty(orders) সব অর্ডারের qty যোগ করবে। কিন্তু ফল আসে NaN, আর
   খালি তালিকায় TypeError। দুটো গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - callback কিছু ফেরত দিচ্ছে?
     - শুরুর value কোথায়?
     - npm run test:l16 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function totalQty(orders) {
  return orders.reduce((sum, o) => {
    sum + o.qty;
  });
}
