# Bonus project (ঐচ্ছিক): ক্লাসের result sheet

**কী করবে:** প্রতিটা ছাত্র `{ name, roll, marks: { bangla, english, math } }`। **Function:** `total(student)` → তিন বিষয়ের যোগ (`Object.values` + reduce)

- `grade(avg)` → 80+ `"A+"`, 70+ `"A"`, 60+ `"A-"`, 50+ `"B"`, 40+ `"C"`, 33+ `"D"`, নইলে `"F"`
- `passed(student)` → সব বিষয়ে 33 বা বেশি (`every`)
- `resultSheet(students)` → মোট বেশি আগে, সমান হলে roll ছোট আগে
- লাইন `"1. রাকিব (roll 2) — 255 — A+"`, ফেল করলে grade-এর জায়গায় `"F (ফেল)"`
- `subjectTop(students, subject)` → সেই বিষয়ে সবচেয়ে বেশি নম্বরের নাম (খালি হলে `null`)। আসল তালিকা বদলাবে না। নিচে নমুনা চালিয়ে দেখাও।

**কোথায়:** VS Code, `js-practice/l16/project-results/` folder, file `results.js`।

**কীভাবে:**
1. আগে বাংলায় ধাপ।
2. প্রতিটা function আলাদা, watch mode-এ test।
3. গড় = total ÷ 3, তারপর grade।
4. শেষে নমুনা চালানো। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `total({"name": "নীলা", "roll": 3, "marks": {"bangla": 85, "english": 78, "math": 92}})` | `255` |
| `grade(85)` | `"A+"` |
| `grade(72.5)` | `"A"` |
| `grade(33)` | `"D"` |
| `grade(20)` | `"F"` |
| `passed({"name": "নীলা", "roll": 3, "marks": {"bangla": 85, "english": 78, "math": 92}})` | `true` |
| `passed({"name": "সুমি", "roll": 1, "marks": {"bangla": 70, "english": 65, "math": 30}})` | `false` |
| `resultSheet([{"name": "নীলা", "roll": 3, "marks": {"bangla": 85, … "english": 80, "math": 87}}])` | `["1. রাকিব (roll 2) — 255 — A+","2. নীলা (roll 3) — 255 — A+","3. সুমি (roll 1) — 165 — F (ফেল)"]` |
| `resultSheet([])` | `[]` |
| `subjectTop([{"name": "নীলা", "roll": 3, "marks": {"bangla": 85, … "math": 87}}], "bangla")` | `"রাকিব"` |
| `subjectTop([], "math")` | `null` |
| `resultSheet(a)`, যেখানে `a = [{"name": "নীলা", "roll": 3, "marks": {"bangla": 85, "english": 78, … "english": 65, "math": 30}}]` | ফেরত `["1. নীলা (roll 3) — 255 — A+", "2. সুমি (roll 1) — 165 — F (ফেল)"]`; তারপর `a` হয় `[{"name": "নীলা", "roll": 3, "marks": {"bangla": 85, "english": 78, … "english": 65, "math": 30}}]` |

`node results.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `1. রাকিব (roll 2) — 255 — A+` / `2. নীলা (roll 3) — 255 — A+` / `3. সুমি (roll 1) — 165 — F (ফেল)` / `অঙ্কে সেরা: নীলা` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/project-results/project-results.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
