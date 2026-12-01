# Debugger দিয়ে NaN ধরো

**কী করবে:** গড় আসে `NaN`। `sum += marks[i];` লাইনে breakpoint দিয়ে প্রতিবার Variables-এ `i` আর `marks[i]` দেখো; শেষবার কী হয়? তারপর ঠিক করো।

**কোথায়:** VS Code, `js-practice/l18/18-fix-loop/` folder, file `average.js`।

**কীভাবে:**
1. `sum += marks[i];` লাইনে breakpoint, JavaScript Debug Terminal-এ `node l18/18-fix-loop/average.js`।
2. F5 চাপতে চাপতে `i` দেখো (Variables-এ), আর `marks[i]` দেখতে Watch-এ `+` দিয়ে `marks[i]` লেখো।
3. শেষ ধাপে `marks[i]` কী? loop-এর condition ঠিক করো।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l18/18-fix-loop/average.js` চালালে:

| কী বদলাবে | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `80` / `60` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/18-fix-loop/18-fix-loop.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
