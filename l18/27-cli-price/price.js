/* ── Sapelume · l18/27-cli-price ─────────────────────────
   কাজ: ভুলের খবর ঠিক পথে
   কী করবে: node price.js <পরিমাণ> <দাম> দেখায় মোট: <n> টাকা। ভুলে কিছুই
   stdout-এ নয়: message console.error দিয়ে, আর process.exitCode = 1।
   ধাপ:
     1. ValidationError class দেওয়া আছে।
     2. main(args): যাচাই করে লেখাটা return করে, ভুলে throw।
     3. নিচে try { console.log(main(process.argv.slice(2))); } catch (e) { … }।
     4. catch-এ: ValidationError হলে console.error(e.message); process.exitCode
     = 1;, নইলে throw e;।
     5. npm run test:l18।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// main(args), তারপর try/catch
