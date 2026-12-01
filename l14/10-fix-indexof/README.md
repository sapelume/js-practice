# প্রথম customer-কে "নেই" বলে

**কী করবে:** `isRegistered(list, name)` থাকলে `"নিবন্ধিত"`, না থাকলে `"নতুন"` দেওয়ার কথা। কিন্তু তালিকার প্রথম জনকে "নতুন" বলে। সারাও।

**কোথায়:** VS Code, `js-practice/l14/10-fix-indexof/` folder, file `firstok.js`।

**কীভাবে:**
1. প্রথম জনকে দিয়ে ডেকে দেখো।
2. Lesson 11-এর falsy।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `isRegistered(["নীলা", "সুমি"], "নীলা")` | `"নিবন্ধিত"` |
| `isRegistered(["নীলা", "সুমি"], "সুমি")` | `"নিবন্ধিত"` |
| `isRegistered(["নীলা"], "রাকিব")` | `"নতুন"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/10-fix-indexof/10-fix-indexof.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
