# Mini code: পিরামিড

**কী করবে:** `rows` সারির পিরামিড: প্রতিটা সারির আগে space, তারপর বিজোড় সংখ্যক `*` (1, 3, 5 …)। যেমন `rows = 3`: `  *`, ` ***`, `*****`।

**কোথায়:** VS Code, `js-practice/l12/mc3-pyramid/` folder, file `pyramid.js`।

**কীভাবে:**
1. প্রতিটা সারিতে আগে `rows - row` টা space।
2. তারপর `2 * row - 1` টা `*`।
3. দুটো ভেতরের loop।
4. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `rows = 3` | `  *` / ` ***` / `*****` |
| `rows = 1` | `*` |
| `rows = 5` | `    *` / `   ***` / `  *****` / ` *******` / `*********` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/mc3-pyramid/mc3-pyramid.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
