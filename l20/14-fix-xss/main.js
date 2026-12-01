/* ── Sapelume · l20/14-fix-xss ───────────────────────────
   কাজ: অচেনা লেখার বিপদ
   কী করবে: মন্তব্যগুলো innerHTML দিয়ে বসানো, তাই অচেনা মানুষের মন্তব্যে
   hidden code চলে যায় (popup!)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - innerHTML লেখাকে HTML ভেবে চালায়।
     - li, strong বানাও; strong.textContent = c.by;
     - li.append(strong, ": " + c.text): append-এ দেওয়া লেখাও লেখা হিসেবেই
     বসে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const comments = [
  { by: "নীলা", text: "দারুণ portfolio!" },
  { by: "অচেনা", text: '<img src="x" onerror="alert(\'ধরা খেলে\')">' },
  { by: "করিম", text: "dark mode-টা সুন্দর" },
];

const list = document.querySelector("#comments");
for (const c of comments) {
  list.innerHTML += `<li><strong>${c.by}</strong>: ${c.text}</li>`;
}
