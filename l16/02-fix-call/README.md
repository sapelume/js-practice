# রেসিপি না দিয়ে রান্না পাঠিয়ে দিল

**কী করবে:** `shout(list)` সব লেখাকে চিৎকার বানাবে (`"বাজার!"`), `applyToAll` দিয়ে। কিন্তু চালালেই `TypeError: fn is not a function`। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l16/02-fix-call/` folder, file `callnow.js`।

**কীভাবে:**
1. `npm run test:l16` চালিয়ে `[l16/02-fix-call]`-এর লাল লাইনের error পড়ো: `fn` আসলে কী? (শুধু `node` চালালে কিছু ছাপে না, কারণ `shout` কেউ ডাকেনি।)
2. callback পাঠানোর সময় bracket নয়।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `shout(["বাজার", "রান্না"])` | `["বাজার!","রান্না!"]` |
| `shout([])` | `[]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/02-fix-call/02-fix-call.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
