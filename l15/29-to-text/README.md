# File-এ রাখার মতো লেখা

**কী করবে:** দুটো function: `toText(tasks)` সাজানো JSON লেখা দেয় (2 space); `fromText(text)` লেখা থেকে আবার array দেয়।

**কোথায়:** VS Code, `js-practice/l15/29-to-text/` folder, file `totext.js`।

**কীভাবে:**
1. `JSON.stringify(tasks, null, 2)`
2. `JSON.parse(text)`
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `toText([{"id": 1, "title": "বাজার"}])` | `"[\n  {\n    \"id\": 1,\n    \"title\": \"বাজার\"\n  }\n]"` |
| `typeof toText([])` | `"string"` |
| আগে `toText`, তারপর `fromText` | `"[{\"id\":1,\"title\":\"বাজার\",\"done\":false}]"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/29-to-text/29-to-text.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
