/* ── Sapelume · l14/27-fix-backup ────────────────────────
   কাজ: Backup নিজে নিজে বদলায়
   কী করবে: makeBackup(list) একটা আলাদা কপি দেওয়ার কথা, যাতে পরে আসল তালিকা
   বদলালেও backup আগের মতো থাকে। কিন্তু থাকে না। সারাও।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - backup নিয়ে আসল তালিকায় push করে দেখো।
     - = কি কপি বানায়?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l14
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function makeBackup(list) {
  const backup = list;
  return backup;
}
