# মোট, গড়, সবচেয়ে বেশি

**কী করবে:** তিনটা pure function: `total(list)`; `average(list)` (এক ঘর দশমিকের **সংখ্যা**, যেমন `13.9`; খালি হলে `null`); `maxOf(list)` (খালি হলে `null`; প্রথম জিনিস দিয়ে শুরু)।

**কোথায়:** VS Code, `js-practice/l14/13-stats/` folder, file `stats.js`।

**কীভাবে:**
1. `for…of` দিয়ে যোগ।
2. গড়: `Math.round(x * 10) / 10`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `total([12, 15, 10, 18, 20, 0, 22])` | `97` |
| `total([])` | `0` |
| `average([12, 15, 10, 18, 20, 0, 22])` | `13.9` |
| `average([])` | `null` |
| `maxOf([3, 9, 2])` | `9` |
| `maxOf([-5, -2, -8])` | `-2` |
| `maxOf([])` | `null` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/13-stats/13-stats.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
