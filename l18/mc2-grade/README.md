# Mini code 2: grade-এর command

**কী করবে:** `node grade.js <নম্বর>` দেখায় grade (80+ `A+`, 70+ `A`, 60+ `A-`, 50+ `B`, 40+ `C`, 33+ `D`, বাকি `F`)। ভুলে stderr আর exit code 1: নম্বর না দিলে `ব্যবহার: node grade.js <নম্বর>`; সংখ্যা নয় বা 0–100-এর বাইরে `নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম <লেখা>`।

**কোথায়:** VS Code, `js-practice/l18/mc2-grade/` folder, file `grade.js`।

**কীভাবে:**
1. `ValidationError` class দেওয়া আছে।
2. `grade(marks)` আলাদা function।
3. `main(args)`: আগে যাচাই, তারপর grade।
4. নিচে try/catch: চেনা ভুলে console.error আর exitCode।
5. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | stdout (`console.log`) | stderr (`console.error`) | exit code |
|---|---|---|---|
| `node l18/mc2-grade/grade.js 85` | `A+` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js 80` | `A+` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js 72.5` | `A` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js 33` | `D` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js 32` | `F` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js 0` | `F` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js 100` | `A+` | (কিছু না) | 0 |
| `node l18/mc2-grade/grade.js` | (কিছু না) | `ব্যবহার: node grade.js <নম্বর>` | 1 |
| `node l18/mc2-grade/grade.js 120` | (কিছু না) | `নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম 120` | 1 |
| `node l18/mc2-grade/grade.js -1` | (কিছু না) | `নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম -1` | 1 |
| `node l18/mc2-grade/grade.js আশি` | (কিছু না) | `নম্বর হতে হবে 0 থেকে 100-এর মধ্যে, পেলাম আশি` | 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/mc2-grade/mc2-grade.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
