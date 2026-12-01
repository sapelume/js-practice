/* ── Sapelume · l20/09-dark-toggle ───────────────────────
   কাজ: Dark mode-এর button
   কী করবে: #theme-toggle click করলে <html>-এ dark class যোগ/বাদ; button-এর
   লেখা dark হলে Light, না হলে Dark; aria-pressed "true"/"false"।
   ধাপ:
     1. const button = document.querySelector("#theme-toggle");
     2. button.addEventListener("click", () => { … })
     3. const dark = document.documentElement.classList.toggle("dark");
     4. লেখা আর aria-pressed বদলাও (practice-এ emoji ছাড়া শুধু Light / Dark)।
     5. npm run test:l20।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// click-এ dark mode
