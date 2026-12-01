# কতদিন লক্ষ্য ছুঁয়েছে

**কী করবে:** `countAtLeast(list, target)`: কয়টা value `target`-এর সমান বা বেশি।

**কোথায়:** VS Code, `js-practice/l14/14-count-above/` folder, file `above.js`।

**কীভাবে:**
1. `for…of`, ভেতরে `if`।
2. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `countAtLeast([12, 15, 10, 18, 20, 0, 22], 15)` | `4` |
| `countAtLeast([], 5)` | `0` |
| `countAtLeast([1, 2], 3)` | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/14-count-above/14-count-above.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
