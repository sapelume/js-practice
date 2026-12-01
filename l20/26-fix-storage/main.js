/* ── Sapelume · l20/26-fix-storage ───────────────────────
   কাজ: storage-এর দুই ফাঁদ
   কী করবে: প্রতিবার page খুললে গোনা বাড়ার কথা (তুমি <n> বার এসেছ), কিন্তু
   আসে 11, 111…। আর ভাষার পছন্দ { lang } object হিসেবে রাখা হয়, ফিরে আসে
   [object Object]।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - getItem সবসময় লেখা (বা null) দেয়।
     - object রাখতে JSON.stringify, পড়তে JSON.parse।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const visits = (localStorage.getItem("visits") ?? 0) + 1;
localStorage.setItem("visits", visits);
document.querySelector("#visits").textContent = `তুমি ${visits} বার এসেছ`;

const settings = localStorage.getItem("settings") ?? { lang: "bn" };
const select = document.querySelector("#lang");
select.value = settings.lang;
document.querySelector("#hello").textContent = settings.lang === "en" ? "Hello!" : "স্বাগতম!";

select.addEventListener("change", () => {
  localStorage.setItem("settings", { lang: select.value });
  document.querySelector("#hello").textContent = select.value === "en" ? "Hello!" : "স্বাগতম!";
});
