# Mini code (extra): ছক ঘোরানো

**কী করবে:** `transpose(grid)`: সারিকে কলাম বানানো নতুন ছক। যেমন `[[1, 2, 3], [4, 5, 6]]` → `[[1, 4], [2, 5], [3, 6]]`। খালি হলে `[]`। আসল ছক বদলাবে না।

**কোথায়:** VS Code, `js-practice/l14/mc3-transpose/` folder, file `transpose.js`।

**কীভাবে:**
1. নতুন ছকে সারি থাকবে আগের কলামের সংখ্যায়।
2. nested loop।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `transpose([[1, 2, 3], [4, 5, 6]])` | `[[1,4],[2,5],[3,6]]` |
| `transpose([])` | `[]` |
| `transpose([[7]])` | `[[7]]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/mc3-transpose/mc3-transpose.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
