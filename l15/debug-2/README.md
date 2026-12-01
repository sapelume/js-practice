# দোকানের object নিজের নাম ভুলে যায়

**কী করবে:** `shop.greet()` দেবে `"স্বাগতম, রিনার টিফিনে"` আর `shop.openFor(hours)` দেবে `"রিনার টিফিন আজ 8 ঘণ্টা খোলা"`। দুটোতেই নাম আসে `undefined`।

**কোথায়:** VS Code, `js-practice/l15/debug-2/` folder, file `shop.js`।

**কীভাবে:**
1. method দুটোর লেখার রূপ দেখো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `shop.greet()` | `"স্বাগতম, রিনার টিফিনে"` |
| `shop.openFor(8)` | `"রিনার টিফিন আজ 8 ঘণ্টা খোলা"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/debug-2/debug-2.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
