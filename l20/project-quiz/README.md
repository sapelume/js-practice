# Bonus project (ঐচ্ছিক): Dev কুইজ 🎮

**কী করবে:** একটা আসল, সুন্দর quiz app, যেটা বন্ধুদের পাঠাতে ইচ্ছে করবে। **UI তৈরি দেওয়া আছে** (`index.html`, `style.css`: dark/light, animation, phone-এ সুন্দর), তুমি লিখবে শুধু `main.js`, পাঁচটা level-এ। প্রতিটা level শেষে browser-এ নতুন কিছু জেগে ওঠে, আর test-এর তালিকায় সেই level সবুজ হয়।

| Level | বানাবে | browser-এ যা দেখবে |
|---|---|---|
| 1 · শুরু | `show()`, `renderQuestion()`, `start()` | "শুরু করি" চাপলে প্রথম প্রশ্ন, উপরে "প্রশ্ন 1/8" |
| 2 · উত্তর | option-এর button, `choose(i)` | চাপলে সবুজ ✓ বা লাল ✗, বাকিগুলো ঝাপসা |
| 3 · score | score, feedback, `next()` | উপরের chip লাফিয়ে বাড়ে, ব্যাখ্যা আসে, পরের প্রশ্ন |
| 4 · ফল | `finish()` | গোল medal-এ score, শিরোনাম, 75%+ হলে card ঝলমল করে |
| 5 · রেকর্ড | `localStorage` | "নতুন রেকর্ড!" সোনালি ব্যাজ, reload দিলেও সেরা score থাকে |

**নিয়ম:** সব লেখা `textContent` দিয়ে (প্রশ্নে `[]`, `#` আছে!)

- `QUESTIONS`-এর অংশ বদলাবে না (test সেটাই ধরে)
- `index.html` আর `style.css` বদলানোর দরকার নেই।

**কোথায়:** VS Code, `js-practice/l20/project-quiz/` folder, file `main.js`।

**কীভাবে:**
1. **আগে খেলে দেখো:** Live Server-এ খোলো, "শুরু করি" চাপো: কিছু হয় না। Console খোলা রাখো। এটাই শুরু।
2. **Level 1:** `show(screenId)` (তিন পর্দার `hidden`), `renderQuestion()` (topic, প্রশ্ন, "প্রশ্ন 1/8", progress bar), `start()`; শেষে `$("#start").addEventListener("click", start)`। Live Server-এ প্রথম প্রশ্ন দেখা গেলে `npm run test:l20`: Level 1 সবুজ?
3. **Level 2:** `renderQuestion()`-এর ভেতরে প্রতিটা option থেকে `button` (class `option`, `data-key` = 1, 2, 3, 4), `#options`-এ `replaceChildren`; প্রতিটায় click → `choose(i)`। `choose`-এ সব disabled, ঠিক/ভুল/dim class।
4. **Level 3:** ঠিক হলে `score++`, chip-এ `Score N`; `#feedback`-এ `<strong>` (ঠিক! / উফ! ঠিক উত্তর: …।) আর ব্যাখ্যা (`append`); `#next` দেখাও; `next()`।
5. **Level 4:** `finish()`: `#final-score`, `#result-title` (100% `নিখুঁত! 🏆`, 75%+ `দারুণ! 🎉`, 50%+ `ভালো চলছে 💪`, বাকি `আবার চেষ্টা করো 🌱`), `#result-msg` (`8টার মধ্যে 6টা ঠিক (75%)।`), `.medal-ring`-এ `style.setProperty("--p", percent)`, 75%+ হলে `#quiz`-এ `celebrate`; `#restart` → `start`।
6. **Level 5:** `localStorage`-এর `quiz-best`; নতুন score বেশি হলে save, `#best`-এ `নতুন রেকর্ড! সেরা: 6/8 🎉` আর `record` class; নইলে `সেরা: 7/8`। storage-এর কাজ try/catch-এ।
7. **বাড়তি (optional, test নেই):** keyboard-এ 1–4 দিয়ে উত্তর; নিজের 2টা প্রশ্ন যোগ; প্রশ্নের ক্রম এলোমেলো। শেষে বন্ধুকে খেলতে দাও, তার score জিজ্ঞেস করো 🙂
8. **জমা:** `npm run test:l20`-এ সব সবুজ, commit `feat: dev quiz`, push।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| Level 1 · "শুরু করি": [পর্দা hidden-এর অবস্থা, topic, প্রশ্ন, progress, bar] | `[[true, false, true], "Lesson 10 · Data", "typeof [] কী দেয়?", "প্রশ্ন 1/8", "0%"]` |
| Level 2 · option-এর button: [লেখা, key, disabled] | `[["\"array\"", "1", false], ["\"object\"", "2", false], ["\"list\"", "3", false], ["\"undefined\"", "4", false]]` |
| Level 2 · ভুলটা (প্রথমটা) চাপলে: [class, disabled] | `[["option wrong", true], ["option correct", true], ["option dim", true], ["option dim", true]]` |
| Level 3 · ঠিকটা চাপলে (তারপর আরেকটা চাপলেও কিছু বদলায় না) | `["Score 1", "ঠিক! array আসলে এক রকম object; array কিনা জানতে Array.isArray()।", "feedback good", false]` |
| Level 3 · ভুল চাপলে | `["Score 0", "উফ! ঠিক উত্তর: \"object\"। array আসলে এক রকম object; array কিনা জানতে Array.isArray()।", "feedback bad"]` |
| Level 3 · পরের প্রশ্ন | `["[10, 9, 1].sort() কী দেয়?", "প্রশ্ন 2/8", true, "", "12.5%"]` |
| Level 4 · 6টা ঠিক | `[[true, true, false], "6/8", "দারুণ! 🎉", "8টার মধ্যে 6টা ঠিক (75%)।", "75", true]` |
| Level 4 · সব ঠিক | `["নিখুঁত! 🏆", true]` |
| Level 4 · একটাও না | `["0/8", "আবার চেষ্টা করো 🌱", false]` |
| Level 5 · প্রথমবার 6 পেলে | `["নতুন রেকর্ড! সেরা: 6/8 🎉", true, "6"]` |
| Level 5 · আগের সেরা 7, এবার 6 | `["সেরা: 7/8", false, "7"]` |
| আবার খেলি | `[[true, false, true], "Score 0", "প্রশ্ন 1/8"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/project-quiz/project-quiz.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
