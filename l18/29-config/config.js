/* ── Sapelume · l18/29-config ────────────────────────────
   কাজ: চ্যালেঞ্জ: শুরুতেই config যাচাই
   কী করবে:
   কীভাবে: ধাপ দেওয়া নেই। README-র লক্ষ্য আর উদাহরণ দেখে নিজে ঠিক করো।
   আটকালে Live AI Mentor-কে জিজ্ঞেস করো।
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

// checkConfig(env)
