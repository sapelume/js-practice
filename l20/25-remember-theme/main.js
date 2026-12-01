/* ── Sapelume · l20/25-remember-theme ────────────────────
   কাজ: Dark mode মনে রাখো
   কী করবে: 09-এর button, এবার পছন্দ মনে রাখে। - click-এ localStorage-এ theme
   = "dark"/"light" রাখো। - page খুললে আগে সেটা পড়ো।
   ধাপ:
     1. apply(theme) function: class, লেখা (emoji ছাড়া Dark / Light),
     aria-pressed (09-এর main.js থেকে কপি করতে পারো)।
     2. খোলার সময়: localStorage.getItem("theme") ?? (matchMedia(…).matches ?
     "dark" : "light")
     3. click-এ localStorage.setItem("theme", next)।
     4. npm run test:l20।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// apply(theme), খোলার সময় পড়া, click-এ লেখা
