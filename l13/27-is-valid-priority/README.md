# `isValidPriority`, হ্যাঁ বা না

**কী করবে:** `isValidPriority(p)` → `low`/`medium`/`high` হলে `true`, নইলে `false` (বড়-ছোট হাত মানবে না: `"High"` চলবে)। তারপর `validatePriority(p)`: ঠিক হলে `null`, নইলে `"priority হবে low, medium বা high"`; ভেতরে `isValidPriority` ডাকবে।

**কোথায়:** VS Code, `js-practice/l13/27-is-valid-priority/` folder, file `priority.js`।

**কীভাবে:**
1. `const x = p.toLowerCase();`
2. তিনটা তুলনা `||` দিয়ে (Lesson 11)।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `isValidPriority("low")` | `true` |
| `isValidPriority("High")` | `true` |
| `isValidPriority("urgent")` | `false` |
| `isValidPriority("")` | `false` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `validatePriority("medium")` | `null` |
| `validatePriority("urgent")` | `"priority হবে low, medium বা high"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/27-is-valid-priority/27-is-valid-priority.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
