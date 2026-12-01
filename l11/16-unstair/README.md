# চ্যালেঞ্জ: সিঁড়ি ভেঙে guard

**কী করবে:** এই file-এ সিঁড়ির মতো একটার ভেতরে আরেকটা `if`। আচরণ হুবহু একই রেখে guard-এ লেখো: কোনো `if` আরেকটা `if`-এর ভেতরে থাকবে না।

**কোথায়:** VS Code, `js-practice/l11/16-unstair/` folder, file `stair.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `name = "   "`, `boxes = 2` | ভুলের বার্তা (`console.error`) "নাম দিতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 0` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 25` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 2` | `অর্ডার নেওয়া হলো` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/16-unstair/16-unstair.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
