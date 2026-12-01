# Backup নিজে নিজে বদলায়

**কী করবে:** `editTitle(task, title)` নতুন title সহ **কপি** দেবে, আর আসল task থাকবে আগের মতো। কিন্তু ডাকার পর আসল task-ও বদলে যায়।

**কোথায়:** VS Code, `js-practice/l15/26-fix-backup/` folder, file `backup.js`।

**কীভাবে:**
1. `const copy = task;` কী করে?
2. নতুন বাক্স বানাও।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `editTitle(a, "সাপ্তাহিক বাজার")`, যেখানে `a = {"title": "বাজার", "done": false}` | ফেরত `{"title": "সাপ্তাহিক বাজার", "done": false}`; তারপর `a` হয় `{"title": "বাজার", "done": false}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/26-fix-backup/26-fix-backup.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
