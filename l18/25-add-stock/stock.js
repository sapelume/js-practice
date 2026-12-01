/* ── Sapelume · l18/25-add-stock ─────────────────────────
   কাজ: আগে যাচাই, তারপর বদল
   কী করবে: addStock(stock, name, qty): সব যাচাই আগে, তারপর stock[name] +=
   qty, নতুন পরিমাণ ফেরত।
   ধাপ:
     1. তিনটা if, প্রতিটায় throw new ValidationError(...), function-এর শুরুতে।
     2. শেষে বদল আর return।
     3. npm run test:l18।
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

// addStock(stock, name, qty)
