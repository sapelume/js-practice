/* ── Sapelume · l20/18-fix-submit ────────────────────────
   কাজ: ঝলক দিয়েই হারিয়ে যায়
   কী করবে: message এক মুহূর্ত দেখিয়েই page reload হয়, আর নাম সবসময় খালি
   পড়ে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - Enter চাপলেও form জমা হয়: button-এর click নয়, form-এর submit।
     - প্রথম লাইনে কী লাগে?
     - name পড়া হচ্ছে page খোলার সময়, তখন খালি।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const form = document.querySelector("#signup");
const status = document.querySelector("#status");
const name = document.querySelector("#name").value.trim();

document.querySelector("button").addEventListener("click", () => {
  if (name.length < 2) {
    document.querySelector("#name-error").textContent = "নাম অন্তত 2 অক্ষরের হবে";
    return;
  }
  status.textContent = `স্বাগতম, ${name}!`;
});
