/* ── Sapelume · l20/debug-1 ──────────────────────────────
   কাজ: Debug 1: পয়েন্টের খাতা
   কী করবে: চালালে error; ঠিক করলে খোলার সাথে সাথেই পয়েন্ট বাড়ে আর click-এ
   কাজ করে না; তারপর পয়েন্ট আসে 05, 055। তিনটা ভুল: selector, listener, যোগ।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - Console-এর লাল লেখা: কোন জিনিস null?
     - function-এর নাম দাও, ডেকো না।
     - textContent লেখা।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
document.querySelector("title").textContent = "স্কোর বোর্ড";
const points = document.querySelector("#points");

function addFive() {
  points.textContent += 5;
}

document.querySelector("#add5").addEventListener("click", addFive());
