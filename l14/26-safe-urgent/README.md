# আসল তালিকা না ছুঁয়ে জরুরি কাজ

**কী করবে:** `withUrgent(list, task)`: সামনে `task` বসানো **নতুন** তালিকা return করে; আসল তালিকা একটুও বদলাবে না।

**কোথায়:** VS Code, `js-practice/l14/26-safe-urgent/` folder, file `urgent.js`।

**কীভাবে:**
1. `const copy = [...list];`
2. copy-তে `unshift`, copy ফেরত।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `withUrgent(a, "জরুরি")`, যেখানে `a = ["বাজার", "রান্না"]` | ফেরত `["জরুরি", "বাজার", "রান্না"]`; তারপর তালিকা `["বাজার", "রান্না"]` |
| `withUrgent(a, "একমাত্র")`, যেখানে `a = []` | ফেরত `["একমাত্র"]`; তারপর তালিকা `[]` |
| `(() => { const a = ['ক']; return withUrgent(a, 'খ') === a; })()` | `false` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/26-safe-urgent/26-safe-urgent.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
