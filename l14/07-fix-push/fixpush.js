/* ── Sapelume · l14/07-fix-push ──────────────────────────
   কাজ: push-এর পরে তালিকা গায়েব
   কী করবে: addAll(list, a, b) দুটো জিনিস যোগ করে তালিকা ফেরত দেওয়ার কথা,
   কিন্তু ফেরত আসে একটা সংখ্যা। সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - addAll(["ক"], "খ", "গ") ডেকে দেখো।
     - push কী return করে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function addAll(list, a, b) {
  list = list.push(a);
  list = list.push(b);
  return list;
}
