# JSON লেখা থেকে হিসাব

**কী করবে:** `countOpen(text)`: `text`-এ task-এর array, JSON লেখা হিসেবে। যেগুলো শেষ হয়নি, সেগুলোর সংখ্যা return করে।

**কোথায়:** VS Code, `js-practice/l15/30-count-json/` folder, file `countjson.js`।

**কীভাবে:**
1. আগে `JSON.parse`।
2. তারপর loop আর গোনা।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `countOpen("[{\"id\": 1, \"title\": \"বাজার করা\", \"priority\": \"high\", … \"done\": false}]")` | `2` |
| `countOpen("[]")` | `0` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/30-count-json/30-count-json.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
