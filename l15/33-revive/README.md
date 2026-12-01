# চ্যালেঞ্জ: তারিখ ফিরিয়ে আনো

**কী করবে:** JSON হয়ে ফিরলে `createdAt` আর Date থাকে না, শুধু লেখা। `loadTasks(text)`: parse করে প্রতিটা কাজের `createdAt` আবার `Date` বানায় (`new Date(লেখা)`), আর array return করে। আসল লেখায় `createdAt` না থাকলে সেই কাজ যেমন আছে তেমন।

**কোথায়:** VS Code, `js-practice/l15/33-revive/` folder, file `revive.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| প্রথম কাজের `createdAt.getUTCFullYear()` | `2026` |
| `typeof …createdAt.getTime` (Date হলে function) | `"function"` |
| createdAt ছাড়া কাজ | `"[{\"title\":\"রান্না\"}]"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/33-revive/33-revive.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
