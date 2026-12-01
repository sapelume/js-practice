# WhatsApp-এর বাজারের তালিকা

**কী করবে:** `parseList(message)`: comma দিয়ে ভাঙে, প্রতিটা trim করে, খালি অংশ বাদ দেয়, তালিকা return করে।

**কোথায়:** VS Code, `js-practice/l14/21-parse/` folder, file `parse.js`।

**কীভাবে:**
1. `split(",")`
2. loop-এ trim, খালি হলে `continue`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `parseList("চাল,ডাল,তেল")` | `["চাল","ডাল","তেল"]` |
| `parseList(" চাল,, ডাল , ")` | `["চাল","ডাল"]` |
| `parseList("")` | `[]` |
| `parseList("একটা")` | `["একটা"]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/21-parse/21-parse.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
