# Customer আছে? কত নম্বরে?

**কী করবে:** `hasCustomer(list, name)` → আছে কি না (`name` trim করে); `positionOf(list, name)` → লাইনে কত নম্বর (1 থেকে গোনা), না থাকলে `"নেই"`।

**কোথায়:** VS Code, `js-practice/l14/09-find/` folder, file `find.js`।

**কীভাবে:**
1. `includes`, `indexOf`।
2. `indexOf` 0 দিলে ফাঁদ: `=== -1` দিয়ে দেখো। লাইনের নম্বর = index + 1।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `hasCustomer(["নীলা", "সুমি"], " সুমি ")` | `true` |
| `hasCustomer(["নীলা"], "সু")` | `false` |
| `positionOf(["নীলা", "সুমি", "রাকিব"], "নীলা")` | `1` |
| `positionOf(["নীলা", "সুমি", "রাকিব"], "রাকিব")` | `3` |
| `positionOf(["নীলা"], "তানিয়া")` | `"নেই"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/09-find/09-find.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
