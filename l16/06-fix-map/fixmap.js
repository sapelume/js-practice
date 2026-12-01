/* ── Sapelume · l16/06-fix-map ───────────────────────────
   কাজ: দাম আসে undefined
   কী করবে: withDelivery(prices) প্রতিটা দামের সাথে 30 টাকা delivery যোগ করা
   নতুন array দেবে। কিন্তু আসছে [undefined, undefined]।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - arrow-এর পরে second bracket আছে?
     - second bracket থাকলে কী লাগে?
     - npm run test:l16 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function withDelivery(prices) {
  return prices.map((p) => {
    p + 30;
  });
}
