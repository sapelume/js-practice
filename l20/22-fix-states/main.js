/* ── Sapelume · l20/22-fix-states ────────────────────────
   কাজ: চুপচাপ খালি profile
   কী করবে: #who-এ নাম আর #info-এ <n>টা public repo দেখানোর কথা। এখন সবসময়
   undefined দেখায়, 404-এ কিছু বলে না, আর নামের HTML চলে যায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - res.json()-এর সামনে কী লাগে?
     - 404-এ res.ok?
     - innerHTML না textContent?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
async function show() {
  const res = await fetch("https://api.github.com/users/rina");
  const user = res.json();
  document.querySelector("#who").innerHTML = user.name;
  document.querySelector("#info").textContent = `${user.public_repos}টা public repo`;
}

show();
