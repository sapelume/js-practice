# শেষ জিনিস, নিরাপদে

**কী করবে:** `lastOf(list)`: শেষ জিনিস return করে; খালি তালিকায় `null`। `at` ছাড়া, index দিয়ে।

**কোথায়:** VS Code, `js-practice/l14/02-last/` folder, file `last.js`।

**কীভাবে:**
1. খালি কি না আগে দেখো (guard)।
2. `list[list.length - 1]`
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `lastOf([1, 2, 3])` | `3` |
| `lastOf(["ক"])` | `"ক"` |
| `lastOf([])` | `null` |
| `lastOf(["বাজার", "রান্না"])` | `"রান্না"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/02-last/02-last.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
