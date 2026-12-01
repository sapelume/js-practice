# দ্বিগুণ হতে হতে

**কী করবে:** `start` থেকে শুরু করে প্রতিবার দ্বিগুণ করো, যতক্ষণ `limit`-এর কম। শেষে দেখাও `ফল: <মান>` আর `ধাপ: <কয়বার দ্বিগুণ>`।

**কোথায়:** VS Code, `js-practice/l12/06-double/` folder, file `double.js`।

**কীভাবে:**
1. `let value = start;` আর `let steps = 0;`
2. `while (value < limit) { value *= 2; steps++; }`
3. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `start = 1`, `limit = 50` | `ফল: 64` / `ধাপ: 6` |
| `start = 3`, `limit = 10` | `ফল: 12` / `ধাপ: 2` |
| `start = 100`, `limit = 50` | `ফল: 100` / `ধাপ: 0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/06-double/06-double.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
