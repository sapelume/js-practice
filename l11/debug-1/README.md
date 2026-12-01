# রাফির grade-এর program সবাইকে A+ দেয়

**কী করবে:** রাফির বন্ধুরা খুশি: সবাই A+ পেয়েছে! আসলে program-এ গোলমাল।

**কোথায়:** VS Code, `js-practice/l11/debug-1/` folder, file `grade.js`।

**কীভাবে:**
1. কয়েকটা নম্বর দিয়ে চালাও, README-র টেবিলের সাথে মেলাও।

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

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
