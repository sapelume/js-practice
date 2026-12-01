# সাপ্তাহিক মেনু, switch দিয়ে

**কী করবে:** শনি: খিচুড়ি, রবি: মুরগি ভাত, সোম: মাছ ভাত, বাকি দিন: ডাল ভাত (`default`)।

**কোথায়:** VS Code, `js-practice/l11/17-menu/` folder, file `menu.js`।

**কীভাবে:**
1. `switch (day) { case "শনি": … break; … default: … }`
2. প্রতিটা case-এর শেষে `break`।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `day = "শনি"` | `খিচুড়ি` |
| `day = "রবি"` | `মুরগি ভাত` |
| `day = "সোম"` | `মাছ ভাত` |
| `day = "মঙ্গল"` | `ডাল ভাত` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/17-menu/17-menu.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
