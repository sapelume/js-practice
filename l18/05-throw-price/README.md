# ভুল দামে লাল বাতি

**কী করবে:** `setPrice(item, price)`: price ধনাত্মক সংখ্যা হলে `item.price` বসিয়ে item return করে; না হলে `throw new Error(`দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম ${price}`)`।

**কোথায়:** VS Code, `js-practice/l18/05-throw-price/` folder, file `price.js`।

**কীভাবে:**
1. function-এর শুরুতে যাচাই: `typeof price !== "number" || !(price > 0)`।
2. ভুল হলে `throw new Error(...)`, message-এ পাওয়া value।
3. যাচাই পার হলে বসাও, return করো।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `setPrice({ name: "ডিম" }, 12)` | `"error হয়নি: {\"name\":\"ডিম\",\"price\":12}"` |
| `setPrice({ name: "ডিম" }, -5)` | `"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম -5"` |
| `setPrice({ name: "ডিম" }, 0)` | `"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম 0"` |
| `setPrice({ name: "ডিম" }, "100")` | `"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম 100"` |
| `setPrice({ name: "ডিম" }, NaN)` | `"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম NaN"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/05-throw-price/05-throw-price.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
