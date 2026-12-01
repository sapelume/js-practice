# শেষ করেও শেষ হয় না!

**কী করবে:** `reopenTask(task)` আর `finishTask(task)` কাজটার `done` বদলাবে। কিন্তু কোনো error নেই, অথচ `done` বদলায় না। দুটো typo খুঁজে ঠিক করো।

**কোথায়:** VS Code, `js-practice/l15/06-fix-typo/` folder, file `typo.js`।

**কীভাবে:**
1. file-এর নিচে `console.log(finishTask({ title: "বাজার", done: false }));` বসিয়ে `node typo.js` চালাও: অদ্ভুত নতুন ঘর এসেছে?
2. ঘরের নাম মিলাও।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `finishTask(a)`, যেখানে `a = {"title": "বাজার", "done": false}` | ফেরত `{"title": "বাজার", "done": true}`; তারপর `a` হয় `{"title": "বাজার", "done": true}` |
| `reopenTask(a)`, যেখানে `a = {"title": "রান্না", "done": true}` | ফেরত `{"title": "রান্না", "done": false}`; তারপর `a` হয় `{"title": "রান্না", "done": false}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/06-fix-typo/06-fix-typo.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
