# Terminal থেকে নাম

**কী করবে:** `greet.js` terminal থেকে নাম নেবে: `node greet.js রিনা` দেখাবে `হ্যালো, রিনা!`; নাম না দিলে `হ্যালো, বন্ধু!`।

**কোথায়:** VS Code, `js-practice/l17/21-greet/` folder, file `greet.js`।

**কীভাবে:**
1. `const name = process.argv[2];` দিয়ে শুরু করো। `console.log(process.argv)` বসিয়ে `node l17/21-greet/greet.js রিনা` চালাও, পুরো array দেখো।
2. নাম না দিলে `name` হবে `undefined`। `name ?? "বন্ধু"` লিখলে `undefined`-এর জায়গায় `"বন্ধু"` বসে।
3. Template literal দিয়ে দেখাও।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/21-greet/greet.js রিনা` | `হ্যালো, রিনা!` |
| `node l17/21-greet/greet.js` | `হ্যালো, বন্ধু!` |
| `node l17/21-greet/greet.js "করিম ভাই"` | `হ্যালো, করিম ভাই!` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/21-greet/21-greet.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
