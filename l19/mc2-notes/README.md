# Mini code 2: নোট যা থেকে যায়

**কী করবে:** Lesson 17-এর নোটের command, এবার file-এ রাখা। `node notes.js add <লেখা>`, `list`, `clear`। file-এর নাম `process.env.NOTES_FILE`, না থাকলে `notes.json` (test নিজের temp file দেয়)। file না থাকলে খালি তালিকা।

**কোথায়:** VS Code, `js-practice/l19/mc2-notes/` folder, file `notes.js`।

**কীভাবে:**
1. `const FILE = process.env.NOTES_FILE ?? "notes.json";`
2. `load()`: readFile + JSON.parse; ENOENT → `[]`।
3. `async function main()`, শেষে `main();`
4. add আর clear-এর পরে `writeFile`।
5. `npm run test:l19`।

**ঠিক হলে:**
test পরপর এই command চালায় (একই file), প্রতিটার output:

| ধাপ | চালাও | যা দেখাবে |
|---|---|---|
| 1 | `node l19/mc2-notes/notes.js list` | `কোনো নোট নেই` |
| 2 | `node l19/mc2-notes/notes.js add দুধ আনা` | `যোগ হলো: দুধ আনা` |
| 3 | `node l19/mc2-notes/notes.js add বিল দেওয়া` | `যোগ হলো: বিল দেওয়া` |
| 4 | `node l19/mc2-notes/notes.js list` | `1. দুধ আনা` / `2. বিল দেওয়া` |
| 5 | `node l19/mc2-notes/notes.js clear` | `2টা নোট মুছে ফেলা হলো` |
| 6 | `node l19/mc2-notes/notes.js list` | `কোনো নোট নেই` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/mc2-notes/mc2-notes.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
