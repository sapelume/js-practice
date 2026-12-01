# `validateTitle`, early return দিয়ে

**কী করবে:** `validateTitle(title)`: আগে `trim`

- খালি হলে `"title খালি রাখা যাবে না"`, 3 অক্ষরের কম হলে `"title অন্তত 3 অক্ষরের হতে হবে"`, 60-এর বেশি হলে `"title 60 অক্ষরের মধ্যে রাখো"`, সব ঠিক হলে `null`। **return** করবে
- `console.log`/`process.exit` নয়।

**কোথায়:** VS Code, `js-practice/l13/14-validate-title/` folder, file `validate.js`।

**কীভাবে:**
1. প্রতিটা ভুলে সাথে সাথে `return`।
2. শেষে `return null;`
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `validateTitle("   ")` | `"title খালি রাখা যাবে না"` |
| `validateTitle(" অ ")` | `"title অন্তত 3 অক্ষরের হতে হবে"` |
| `validateTitle("বাজার করা")` | `null` |
| `validateTitle("ab")` | `"title অন্তত 3 অক্ষরের হতে হবে"` |
| `validateTitle("abc")` | `null` |
| `validateTitle("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx")` | `null` |
| `validateTitle("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx")` | `"title 60 অক্ষরের মধ্যে রাখো"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/14-validate-title/14-validate-title.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
