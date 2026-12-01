# Debug 2: খাতার তিন ভুল

**কী করবে:** `save` করা file সাজানো থাকে না (সব এক লাইনে); `load` নেই এমন file-এ `[]` দেয় না, error দেয়; আর `count` সবসময় ভুল। তিনটা ঠিক করো।

**কোথায়:** VS Code, `js-practice/l19/debug-2/` folder, file `store.js`।

**কীভাবে:**
1. `JSON.stringify(x, ?, 2)`: মাঝের জিনিসটা কী?
2. file না থাকার খবর error-এর কোন ঘরে? `name` না `code`?
3. `readFile`-এ encoding আছে?
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| save-এর পরে file-এ কয় লাইন | `12` |
| নেই এমন file load | `[]` |
| save-এর পরে count | `2` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/debug-2/debug-2.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
