# খাতায় লেখা, খাতা থেকে পড়া

**কী করবে:** `saveTasks(file, tasks)`: `JSON.stringify(tasks, null, 2)` লিখে রাখো। `loadTasks(file)`: পড়ে parse করে ফেরত; file না থাকলে (`ENOENT`) `[]`; অন্য error আবার throw।

**কোথায়:** VS Code, `js-practice/l19/21-storage/` folder, file `storage.js`।

**কীভাবে:**
1. `const { readFile, writeFile } = require("node:fs/promises");`
2. `await writeFile(file, …)`
3. `await readFile(file, "utf8")`, তারপর `JSON.parse`।
4. catch-এ `error.code === "ENOENT"`।
5. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
6. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| save-এর পরে file-এর লেখা (সাজানো JSON) | `"[\n  {\n    \"id\": 1,\n    \"title\": \"বাজার করা\",\n    \"done\": false\n  },\n  {\n    \"id\": 2,\n    \"title\": \"রান্না\",\n    \"done\": true\n  }\n]"` |
| save, তারপর load | `[{"id": 1, "title": "বাজার করা", "done": false}, {"id": 2, "title": "রান্না", "done": true}]` |
| নেই এমন file load | `[]` |
| ভাঙা JSON: কোন error উপরে আসে | `"SyntaxError"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/21-storage/21-storage.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
