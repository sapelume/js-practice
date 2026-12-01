/* ── Sapelume · l20/debug-2 ──────────────────────────────
   কাজ: Debug 2: অতিথির খাতা
   কী করবে: জমা দিলে page reload হয়, মন্তব্য সবসময় খালি যায়, আর কেউ HTML
   লিখলে সেটা চলে। তিনটা ভুল সারাও; খালি মন্তব্য যোগ হবে না; যোগের পরে ঘর
   খালি।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - submit-এর প্রথম লাইন?
     - value কখন পড়া হচ্ছে?
     - innerHTML না textContent?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const form = document.querySelector("#guestbook");
const text = document.querySelector("#msg").value;

form.addEventListener("submit", () => {
  document.querySelector("#entries").innerHTML += `<li>${text}</li>`;
});
