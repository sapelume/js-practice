# চ্যালেঞ্জ: দুই তালিকা মেশানো, কাউকে না ছুঁয়ে

**কী করবে:** `mergeLists(a, b)`: আগে `a`-এর সব, তারপর `b`-এর যেগুলো এখনো নেই; নতুন তালিকা return করে। `a` বা `b` কোনোটাই বদলাবে না।

**কোথায়:** VS Code, `js-practice/l14/28-merge/` folder, file `merge.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `mergeLists(["ক", "খ"], ["খ", "গ"])` | `["ক","খ","গ"]` |
| `mergeLists([], ["ক"])` | `["ক"]` |
| `mergeLists(["ক"], [])` | `["ক"]` |
| `(() => { const a = ['ক']; const b = ['খ']; mergeLists(a, b); return a.length + b.length; })()` | `2` |
| `(() => { const a = ['ক']; return mergeLists(a, []) === a; })()` | `false` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/28-merge/28-merge.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
