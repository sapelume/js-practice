/* ── Sapelume · l19/26-fix-ok ────────────────────────────
   কাজ: চুপচাপ খালি উত্তর
   কী করবে: postTitle(id): post-এর title। এখন সবসময় undefined, আর নেই এমন
   post-এ error-ও আসে না।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - res.json() কী return করে? সামনে কী লাগবে?
     - 404-এ fetch কি নিজে error দেয়?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const API = "https://jsonplaceholder.typicode.com";

async function postTitle(id) {
  const res = await fetch(`${API}/posts/${id}`);
  const data = res.json();
  return data.title;
}

module.exports = { postTitle };
