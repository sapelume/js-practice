# আসল কাজ না ছুঁয়ে শেষ চিহ্ন

**কী করবে:** `markDone(task)`: done `true` করা **নতুন** object return করে; আসল task যেমন ছিল তেমন থাকে।

**কোথায়:** VS Code, `js-practice/l15/25-pure-done/` folder, file `puredone.js`।

**কীভাবে:**
1. `return { ...task, done: true };`
2. আসলটায় হাত দিও না।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `markDone(a)`, যেখানে `a = {"title": "বাজার", "done": false}` | ফেরত `{"title": "বাজার", "done": true}`; তারপর `a` হয় `{"title": "বাজার", "done": false}` |
| `markDone(a)`, যেখানে `a = {"title": "রান্না", "done": true}` | ফেরত `{"title": "রান্না", "done": true}`; তারপর `a` হয় `{"title": "রান্না", "done": true}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/25-pure-done/25-pure-done.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
