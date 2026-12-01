# Mini code 2: TDD-তে chunk

**কী করবে:** `chunk-tests.js`-এ 5টা test লেখা আছে (লাল)। লাল → সবুজ → গোছানো চক্রে `chunk(list, size)` লেখো: তালিকাকে `size` মাপের টুকরোয় ভাগ; size 1-এর কম হলে `RangeError`; আসল তালিকা অক্ষত।

**কোথায়:** VS Code, `js-practice/l21/mc2-tdd-chunk/` folder, file `chunk.js`।

**কীভাবে:**
1. terminal-এ (মূল `js-practice` folder থেকে) `node --test l21/mc2-tdd-chunk/chunk-tests.js`: 5টাই লাল দিয়ে শুরু, একটা একটা করে সবুজ করো।
2. loop-এ `i += size`, `list.slice(i, i + size)`।
3. `module.exports = { chunk };`
4. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `chunk([1, 2, 3, 4], 2)` | `[[1,2],[3,4]]` |
| `chunk([1, 2, 3, 4, 5], 2)` | `[[1,2],[3,4],[5]]` |
| `chunk([], 3)` | `[]` |
| `chunk(["ক", "খ", "গ"], 5)` | `[["ক","খ","গ"]]` |
| chunk([1], 0)-এর error | `"RangeError"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/mc2-tdd-chunk/mc2-tdd-chunk.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
