# একা করো: user-দের backup

**কী করবে:** `backupUsers(ids, file)`: সব id-র user একসাথে আনো (`https://jsonplaceholder.typicode.com/users/<id>`), যাদের পাওয়া গেল তাদের `{ id, name, email }` (id-এর ক্রমে) `file`-এ সাজানো JSON (`null, 2`) হিসেবে লেখো। ফেরত: `{ saved: <সংখ্যা>, failed: [না পাওয়া id] }`। কাউকেই না পেলে file ছোঁবে না, `throw new Error("একজনকেও পাওয়া যায়নি, file বদলাইনি")`।

**কোথায়:** VS Code, `js-practice/l19/independent/` folder, file `backup.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await backupUsers([1, 99, 3], f)` | `{"saved": 2, "failed": [99]}` |
| file-এ কী লেখা হলো | `[{"id": 2, "name": "Ervin Howell", "email": "Shanna@melissa.tv"}, {"id": 1, "name": "Leanne Graham", "email": "Sincere@april.biz"}]` |
| file সাজানো (null, 2) | `true` |
| কেউ না এলে: message, আর file আগের মতো | `["একজনকেও পাওয়া যায়নি, file বদলাইনি", "পুরোনো"]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/independent/independent.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
