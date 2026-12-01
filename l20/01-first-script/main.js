/* ── Sapelume · l20/01-first-script ──────────────────────
   কাজ: প্রথম browser script
   কী করবে: page খুললেই #out-এ লেখা হবে পাতার নাম: <document.title>, আর
   Console-এ menu-র link কয়টা (menu-তে 3টা link)।
   ধাপ:
     1. index.html-এর শেষে <script type="module" src="main.js"> আগেই আছে।
     2. document.querySelector("#out").textContent = "পাতার নাম: " +
     document.title;
     3. document.querySelectorAll("nav a").length দিয়ে গোনো, তারপর
     console.log("menu-তে " + n + "টা link") ছাপাও (n-এ গোনা সংখ্যা)।
     4. Live Server-এ খুলে Console দেখো (F12 চাপো, তারপর Console tab)।
     5. terminal-এ (মূল js-practice folder-এ) প্রথমবার git pull আর npm install;
     তারপর npm run test:l20। বেশিরভাগ ✖ লাল থাকবে, ঠিক আছে: শুধু
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// page খুললেই চলবে
