# রাফির পরীক্ষার grade

**কী করবে:** নম্বর থেকে grade: 80 বা বেশি A+, 70 বা বেশি A, 60 বা বেশি A-, 50 বা বেশি B, নইলে F।

**কোথায়:** VS Code, `js-practice/l11/06-grade/` folder, file `grade.js`।

**কীভাবে:**
1. `else if`-এর সারি, উপর থেকে বড় সীমা।
2. কিনারের value 80, 79, 70, 69, 60, 50, 49 দিয়ে দেখো।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `score = 80` | `A+` |
| `score = 79` | `A` |
| `score = 70` | `A` |
| `score = 69` | `A-` |
| `score = 60` | `A-` |
| `score = 50` | `B` |
| `score = 49` | `F` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/06-grade/06-grade.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
