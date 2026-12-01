# চ্যালেঞ্জ: অর্ডারের status থেকে message

**কী করবে:** চারটা status (`new`, `cooking`, `ready`, `delivered`) থেকে নিচের message; অজানা status-এ `console.error` দিয়ে `অজানা status: <status>` আর `process.exit(1)`।

**কোথায়:** VS Code, `js-practice/l11/20-status/` folder, file `status.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `status = "new"` | `অর্ডার পেয়েছি` |
| `status = "cooking"` | `রান্না চলছে, আর একটু অপেক্ষা করুন` |
| `status = "ready"` | `খাবার তৈরি, এখনই পাঠাচ্ছি` |
| `status = "delivered"` | `পৌঁছে গেছে, ধন্যবাদ!` |
| `status = "lost"` | ভুলের বার্তা (`console.error`) "অজানা status…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/20-status/20-status.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
