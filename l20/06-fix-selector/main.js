/* ── Sapelume · l20/06-fix-selector ──────────────────────
   কাজ: null-এর ফাঁদ
   কী করবে: চালালেই TypeError। তিনটা selector-এর ভুল আর একটা তালিকার ভুল। ঠিক
   হলে: নাম Rina, সংখ্যা 4, সব card-এ seen class।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - Console-এর error-এর লাইন দেখো: কোন জিনিস null?
     - id হলে #, class হলে .।
     - querySelectorAll-এর তালিকার নিজের classList নেই।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
document.querySelector("name").textContent = "Rina";
document.querySelector(".count").textContent = document.querySelectorAll("card").length;
document.querySelectorAll(".card").classList.add("seen");
