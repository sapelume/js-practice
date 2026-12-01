# চ্যালেঞ্জ: বেশি দেরি হলে থামো

**কী করবে:** `withTimeout(promise, ms)`: `promise` ms-এর মধ্যে শেষ হলে তার ফল (বা তার error)। না হলে `new Error(`সময় শেষ: ${ms}ms`)` দিয়ে reject। (Promise.race না জানলেও চলবে: `new Promise` আর `setTimeout` দিয়ে।)

**কোথায়:** VS Code, `js-practice/l19/20-timeout/` folder, file `timeout.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| 30 ms-এর কাজ, সীমা 200 ms | `"এল"` |
| 300 ms-এর কাজ, সীমা 50 ms | `"Error: সময় শেষ: 50ms"` |
| নিজেই ব্যর্থ হলে তার error | `"Error: ভাঙা"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/20-timeout/20-timeout.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
