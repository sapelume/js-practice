# Mini code 3: এক file ভেঙে module

**কী করবে:** `shop.mjs`-এ সব code ছিল; এখন `Item` class আর `cartTotal` function `items.mjs`-এ সরানো হবে। `shop.mjs` (বদলাবে না) সেগুলো import করে। `items.mjs` লেখো।

**কোথায়:** VS Code, `js-practice/l17/mc3-split/` folder, file `items.mjs`।

**কীভাবে:**
1. ধাপ দেওয়া নেই; লক্ষ্য দেখে নিজে করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/mc3-split/shop.mjs` | `ডিম: 144` / `রুটি: 40` / `দুধ: 180` / `মোট: 364` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/mc3-split/mc3-split.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
