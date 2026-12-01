# চ্যালেঞ্জ: ছোট dashboard

**কী করবে:** `dashboard(ids)`: প্রতিটা id-র জন্য user আর তার post (`https://jsonplaceholder.typicode.com/posts?userId=<id>`) **একসাথে**। ফল: `{ ok: [{ name, posts: <সংখ্যা> }], failed: [id] }` (id-এর ক্রমে)। একজনের কিছু না পেলে সে failed-এ, বাকিরা ok-তে।

**কোথায়:** VS Code, `js-practice/l19/33-dashboard/` folder, file `dashboard.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await dashboard([1, 2, 9])` | `{"ok": [{"name": "Leanne Graham", "posts": 3}, {"name": "Ervin Howell", "posts": 1}], "failed": [9]}` |
| `await dashboard([])` | `{"ok": [], "failed": []}` |
| চারটা 120 ms-এর অনুরোধ, 300 ms-এর কম (একসাথে) | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/33-dashboard/33-dashboard.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
