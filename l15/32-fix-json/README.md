# ভাঙা JSON সারাও

**কী করবে:** `text`-এ রিনার একটা task JSON হিসেবে লেখা, কিন্তু `JSON.parse` চালালে SyntaxError। লেখাটা (`text`) ঠিক করো, যাতে `loadTask()` কাজ করে। JSON-এর তিনটা নিয়ম ভাঙা আছে।

**কোথায়:** VS Code, `js-practice/l15/32-fix-json/` folder, file `fixjson.js`।

**কীভাবে:**
1. চালাও, error-এর অবস্থান পড়ো।
2. key আর লেখা double quote-এ; শেষে বাড়তি comma নয়।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `loadTask()` | `"{\"title\":\"বাজার\",\"done\":false,\"priority\":\"high\"}"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/32-fix-json/32-fix-json.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
