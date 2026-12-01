# সব মিশিয়ে: বিলের আগের যাচাই

**কী করবে:** বিলের আগে যাচাইয়ের file-এ চার রকম গোলমাল: একটা `=`, শূন্যের ফাঁদ, `||`-এর ফাঁদ, আর থামতে ভুলে যাওয়া guard।

**কোথায়:** VS Code, `js-practice/l11/debug-3/` folder, file `checkout.js`।

**কীভাবে:**
1. কয়েকটা value দিয়ে চালাও, README-র টেবিলের সাথে মেলাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `boxes = 2`, `discount = 0`, `priority = "high"` | `বক্স: 2` / `ছাড়: 0 টাকা` / `priority: high` |
| `boxes = 0`, `discount = 0`, `priority = "high"` | ভুলের বার্তা (`console.error`) "বক্স দিতে হবে…", exit code 1 |
| `boxes = 2`, `discount = null`, `priority = "low"` | `বক্স: 2` / `ছাড়: 0 টাকা` / `priority: low` |
| `boxes = 2`, `discount = 30`, `priority = "urgent"` | ভুলের বার্তা (`console.error`) "priority ঠিক নয়…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
