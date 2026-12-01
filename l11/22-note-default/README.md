# নোট থাকলে পরিষ্কার, না থাকলে বিকল্প

**কী করবে:** নোট `null` হতে পারে। এক লাইনে: থাকলে trim করা নোট, না থাকলে `কোনো নোট নেই`। `?.` আর `??` দুটোই লাগবে।

**কোথায়:** VS Code, `js-practice/l11/22-note-default/` folder, file `notedef.js`।

**কীভাবে:**
1. `const shown = note?.trim() ?? "কোনো নোট নেই";`
2. `console.log(shown);` দিয়ে দেখাও।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `note = null` | `কোনো নোট নেই` |
| `note = "  ঝাল কম "` | `ঝাল কম` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/22-note-default/22-note-default.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
