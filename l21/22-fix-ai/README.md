# এবার AI-এর code সারাও

**কী করবে:** 21-এর `uniqueTags`-এর AI version সারাও, যাতে নিচের টেবিল মেলে। তোমার 21-এর test এখানে কপি করে চালিয়ে দেখতে পারো (`tags-tests.js`)।

**কোথায়:** VS Code, `js-practice/l21/22-fix-ai/` folder, file `tags.js`।

**কীভাবে:**
1. `split(" ")` চিহ্ন লাগা tag ধরতে পারে না। এই pattern হুবহু কপি করো (regex এখন শেখার দরকার নেই): `text.match(/#[\p{L}\p{M}\p{N}_]+/gu)`। মানে: `#`-এর পরে বাংলা বা যেকোনো ভাষার অক্ষর, সংখ্যা বা `_` যতগুলো আছে, সব নিয়ে একটা tag।
2. `match` কিছু না পেলে `null`: `?? []`।
3. ছোট হাতে করো, তারপর একবার করে রাখো, ক্রম ঠিক রেখে (Hint: `[...new Set(list)]` একই জিনিস একবার রাখে, ক্রম বদলায় না)।
4. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `uniqueTags("বাজার #home #urgent")` | `["#home","#urgent"]` |
| `uniqueTags("#Work report #work")` | `["#work"]` |
| `uniqueTags("(#urgent) কেনা #বাজার,")` | `["#urgent","#বাজার"]` |
| `uniqueTags("শুধু লেখা")` | `[]` |
| `uniqueTags("#a #b #A #c_1")` | `["#a","#b","#c_1"]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/22-fix-ai/22-fix-ai.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
