# বাঁশি বাজেনি

**কী করবে:** দুটো function-এ ভুল ইনপুটে লাল বাতি জ্বলার কথা, কিন্তু একটা কিছুই থামায় না, আরেকটা Error নয় এমন জিনিস ছোঁড়ে। দুটোই `throw new Error`, নিচের message-এ।

- `setPriority`: `priority হতে হবে low, medium বা high, পেলাম <মান>`
- `setTitle`: `task-এর নাম খালি রাখা যাবে না`

**কোথায়:** VS Code, `js-practice/l18/06-fix-throw/` folder, file `rules.js`।

**কীভাবে:**
1. `return new Error` আর `throw new Error`-এর পার্থক্য?
2. `throw "লেখা"`-এ name বা stack থাকে?
3. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `setPriority({}, "urgent")` | `"Error: priority হতে হবে low, medium বা high, পেলাম urgent"` |
| `setPriority({}, "high")` | `"error হয়নি: {\"priority\":\"high\"}"` |
| `setTitle({}, "   ")` | `"Error: task-এর নাম খালি রাখা যাবে না"` |
| `setTitle({}, "রান্না")` | `"error হয়নি: {\"title\":\"রান্না\"}"` |
| ছোঁড়া জিনিসটা আসল Error? | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/06-fix-throw/06-fix-throw.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
