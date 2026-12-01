# নিজের রাঁধুনি: সবার ওপর একই কাজ

**কী করবে:** `applyToAll(list, fn)`: list-এর প্রতিটা জিনিসে `fn` চালিয়ে ফলগুলোর **নতুন** array return করে (loop দিয়ে; map এখনো নয়)। সাথে `double(x)` (x × 2) আর `addVat(x)` (x × 1.05, `Math.round`)।

**কোথায়:** VS Code, `js-practice/l16/01-apply/` folder, file `apply.js`।

**কীভাবে:**
1. `const result = [];` তারপর `for (const x of list) result.push(fn(x));`
2. double আর addVat ছোট function।
3. ডাকার সময় `applyToAll([1, 2], double)`: bracket ছাড়া। `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `applyToAll([1, 2, 3], double)` | `"[2,4,6]"` |
| `applyToAll([100, 250], addVat)` | `"[105,263]"` |
| `applyToAll(["ক", "খ"], (s) => s + "!")` | `"[\"ক!\",\"খ!\"]"` |
| ডাকার পর আসল `a = [5, 6]` | `"[5,6]"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/01-apply/01-apply.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
