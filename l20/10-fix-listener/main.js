/* ── Sapelume · l20/10-fix-listener ──────────────────────
   কাজ: Click-এ কিছু হয় না
   কী করবে: পানির গ্লাস গোনার page। এখন খোলার সাথে সাথেই একবার বাড়ে, click-এ
   আর কিছু হয় না, আর গোনা আসে 01, 011…। ঠিক করো; #reset দিয়ে 0।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - addEventListener-এ function-এর নাম দাও, ডেকো না (bracket নয়)।
     - textContent সবসময় লেখা দেয়; যোগের আগে Number(...) দিয়ে সংখ্যা বানাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const count = document.querySelector("#count");

function increase() {
  count.textContent += 1;
}

document.querySelector("#plus").addEventListener("click", increase());
