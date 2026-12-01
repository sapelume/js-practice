/* ── Sapelume · l18/mc2-grade ────────────────────────────
   কাজ: Mini code 2: grade-এর command
   কী করবে: node grade.js <নম্বর> দেখায় grade (80+ A+, 70+ A, 60+ A-, 50+ B,
   40+ C, 33+ D, বাকি F)।
   ধাপ:
     1. ValidationError class দেওয়া আছে।
     2. grade(marks) আলাদা function।
     3. main(args): আগে যাচাই, তারপর grade।
     4. নিচে try/catch: চেনা ভুলে console.error আর exitCode।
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

// grade(marks), main(args), try/catch
