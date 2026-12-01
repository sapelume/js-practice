# একটা অক্ষর কতবার

**কী করবে:** `text`-এ `letter` কতবার আছে: `<সংখ্যা> বার`।

**কোথায়:** VS Code, `js-practice/l12/21-count-letter/` folder, file `count.js`।

**কীভাবে:**
1. `let count = 0;`
2. `for (const ch of text) { if (ch === letter) count++; }`
3. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `text = "banana"`, `letter = "a"` | `3 বার` |
| `text = "mississippi"`, `letter = "s"` | `4 বার` |
| `text = "tiffin"`, `letter = "z"` | `0 বার` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/21-count-letter/21-count-letter.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
