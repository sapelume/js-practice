/* ── Sapelume · l20/debug-3 ──────────────────────────────
   কাজ: Debug 3: cache-এর গোলমাল
   কী করবে: GitHub থেকে public_repos এনে #stars-এ <n>টা repo দেখায়, আর শেষ
   ফল localStorage-এর last-এ { repos, at } হিসেবে রাখে; খোলার সময় সেটা থাকলে
   #cached-এ আগের বার: <repos>টা।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - res.json() কী দেয়?
     - ভুলে #stars-এ আনা গেল না।
     - JSON.stringify / JSON.parse।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const old = localStorage.getItem("last");
if (old) document.querySelector("#cached").textContent = `আগের বার: ${old.repos}টা`;

async function load() {
  const res = await fetch("https://api.github.com/users/rina");
  const user = res.json();
  document.querySelector("#stars").textContent = `${user.public_repos}টা repo`;
  localStorage.setItem("last", { repos: user.public_repos, at: "আজ" });
}

load();
