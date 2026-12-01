# Progress bar, loop দিয়ে

**কী করবে:** `done`, `total`, `width` থেকে progress bar: ভরা ঘর `#`, খালি `-`, তারপর শতাংশ। যেমন `[######----] 60%`।

**কোথায়:** VS Code, `js-practice/l12/25-progress/` folder, file `progress.js`।

**কীভাবে:**
1. শতাংশ আর ভরা ঘর `Math.round` দিয়ে।
2. Loop `i < width`, ভেতরে ternary।
3. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `done = 3`, `total = 5`, `width = 10` | `[######----] 60%` |
| `done = 0`, `total = 5`, `width = 10` | `[----------] 0%` |
| `done = 5`, `total = 5`, `width = 10` | `[##########] 100%` |
| `done = 1`, `total = 4`, `width = 8` | `[##------] 25%` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/25-progress/25-progress.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
