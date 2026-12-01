/* ── Sapelume · l20/project-quiz ─────────────────────────
   কাজ: Bonus project (ঐচ্ছিক): Dev কুইজ 🎮
   কী করবে: একটা আসল, সুন্দর quiz app, যেটা বন্ধুদের পাঠাতে ইচ্ছে করবে।
   ধাপ:
     1. আগে খেলে দেখো: Live Server-এ খোলো, "শুরু করি" চাপো: কিছু হয় না।
     Console খোলা রাখো। এটাই শুরু।
     2. Level 1: show(screenId) (তিন পর্দার hidden), renderQuestion() (topic,
     প্রশ্ন, "প্রশ্ন 1/8", progress bar), start(); শেষে
     3. Level 2: renderQuestion()-এর ভেতরে প্রতিটা option থেকে button (class
     option, data-key = 1, 2, 3, 4), #options-এ replaceChildren; প্রতিটায়
     4. Level 3: ঠিক হলে score++, chip-এ Score N; #feedback-এ <strong> (ঠিক! /
     উফ! ঠিক উত্তর: …।) আর ব্যাখ্যা (append); #next দেখাও; next()।
     5. Level 4: finish(): #final-score, #result-title (100% নিখুঁত! 🏆, 75%+
     দারুণ! 🎉, 50%+ ভালো চলছে 💪, বাকি আবার চেষ্টা করো 🌱), #result-msg (8টার
     6. Level 5: localStorage-এর quiz-best; নতুন score বেশি হলে save, #best-এ
     নতুন রেকর্ড! সেরা: 6/8 🎉 আর record class; নইলে সেরা: 7/8। storage-এর কাজ
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ===== প্রশ্নের তালিকা (তৈরি দেওয়া; চাইলে নিজের প্রশ্ন যোগ করো) =====
const QUESTIONS = [
  { topic: "Lesson 10 · Data", q: "typeof [] কী দেয়?", options: ['"array"', '"object"', '"list"', '"undefined"'], answer: 1, why: "array আসলে এক রকম object; array কিনা জানতে Array.isArray()।" },
  { topic: "Lesson 14 · Array", q: "[10, 9, 1].sort() কী দেয়?", options: ["[1, 9, 10]", "[10, 9, 1]", "[1, 10, 9]", "error"], answer: 2, why: "compare function ছাড়া sort লেখার মতো সাজায়: \"10\" আগে \"9\"-এর।" },
  { topic: "Lesson 15 · Object", q: "const a = { n: 1 }; const b = a; b.n = 2; তাহলে a.n কত?", options: ["1", "2", "undefined", "error, কারণ const"], answer: 1, why: "a আর b একই object-এর দুই ঠিকানা; const ঠিকানা আটকায়, ভেতর নয়।" },
  { topic: "Lesson 17 · Class", q: "class-এর বাইরে থেকে #balance পড়লে কী হয়?", options: ["undefined", "0", "চালানোর আগেই SyntaxError", "শুধু সতর্কতা"], answer: 2, why: "# ঘর private; বাইরে লেখাই যায় না, JavaScript পড়ার সময়ই আটকায়।" },
  { topic: "Lesson 18 · Error", q: "খালি catch (e) {} কেন বিপদ?", options: ["program ধীর হয়", "ভুল লুকায়, ভুল ফল নিয়ে চলতে থাকে", "SyntaxError দেয়", "কোনো বিপদ নেই"], answer: 1, why: "catch তখনই, যখন error নিয়ে কিছু করতে পারো; নইলে উপরে যেতে দাও।" },
  { topic: "Lesson 19 · Async", q: "setTimeout(fn, 0) দিলে fn কখন চলে?", options: ["সাথে সাথে", "চলমান সব code শেষ হলে", "কখনো না", "1 সেকেন্ড পরে"], answer: 1, why: "0 ms মানেও লাইনে দাঁড়ানো; হাত খালি হলে তবে।" },
  { topic: "Lesson 19 · fetch", q: "fetch-এ 404 এলে কী হয়?", options: ["fetch error ছোঁড়ে", "error নেই, res.ok হয় false", "program থেমে যায়", "আবার চেষ্টা করে"], answer: 1, why: "404-ও একটা উত্তর; তাই নিজে res.ok দেখতে হয়।" },
  { topic: "Lesson 20 · DOM", q: "অচেনা মানুষের লেখা page-এ বসানোর নিরাপদ উপায়?", options: ["innerHTML", "textContent", "document.write", "outerHTML"], answer: 1, why: "textContent লেখাকে লেখা হিসেবেই বসায়; innerHTML-এ XSS-এর বিপদ।" },
];
// ===== এখান থেকে তোমার code =====
const $ = (selector) => document.querySelector(selector);
const state = { index: 0, score: 0, answered: false };

// ───────── Level 1 · শুরু আর প্রথম প্রশ্ন ─────────
// show(screenId): তিনটা পর্দার (#start-screen, #question-screen, #result-screen) শুধু একটা দেখাও (hidden)
// renderQuestion(): #q-topic, #q-text, #progress-text ("প্রশ্ন 1/8"), #progress-bar-এর width
// start(): state শূন্য করো, প্রশ্নের পর্দা দেখাও, renderQuestion()

// ───────── Level 2 · উত্তরের button ─────────
// renderQuestion()-এর ভেতরে: প্রতিটা option-এর জন্য <button class="option" data-key="1"> (textContent!)
// choose(i): সব button disabled; ঠিকটায় "correct", বাছাই করা ভুলটায় "wrong", বাকিগুলোয় "dim"

// ───────── Level 3 · score আর পরের প্রশ্ন ─────────
// ঠিক হলে score++, #score-chip-এ "Score N"; #feedback-এ "ঠিক! …" বা "উফ! ঠিক উত্তর: …। …"
// #next দেখাও (শেষ প্রশ্নে লেখা "ফল দেখি →"); next(): পরের প্রশ্ন, বা finish()

// ───────── Level 4 · ফল ─────────
// finish(): #final-score "6/8", #result-title (100% · 75%+ · 50%+ · বাকি), #result-msg, .medal-ring-এর --p

// ───────── Level 5 · সেরা score মনে রাখা ─────────
// localStorage-এর "quiz-best"; বেশি হলে "নতুন রেকর্ড! …" আর #best-এ "record" class, নইলে "সেরা: N/8"

// ───────── শেষে: event listener (#start, #next, #restart) ─────────
