# Debug 3: AI-এর সারাংশ

**কী করবে:** AI-এর `summarize` সাধারণ input-এ ঠিক, কিন্তু খালি তালিকায় ভাঙে, ভুল amount গোনে, আর আসল তালিকা এলোমেলো করে দেয়। সারাও: শুধু ধনাত্মক সংখ্যার amount গোনা

- খালিতে `{ count: 0, total: 0, average: 0, biggest: null }`
- আসল তালিকা অক্ষত।

**কোথায়:** VS Code, `js-practice/l21/debug-3/` folder, file `summary.js`।

**কীভাবে:**
1. খালি তালিকায় কী কী ভাঙে? (ভাগ, [0].id)
2. `"500"` বা `-20` amount?
3. `sort` না `toSorted`?
4. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `summarize([{"id": 1, "amount": 300}, {"id": 2, "amount": 500}, {"id": 3, "amount": 100}])` | `{"count":3,"total":900,"average":300,"biggest":2}` |
| `summarize([])` | `{"count":0,"total":0,"average":0,"biggest":null}` |
| `summarize([{"id": 1, "amount": "500"}, {"id": 2, "amount": -20}, {"id": 3, "amount": 90}])` | `{"count":1,"total":90,"average":90,"biggest":3}` |
| summarize-এর পরে আসল তালিকার ক্রম | `[1,2]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
