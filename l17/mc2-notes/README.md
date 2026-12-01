# Mini code 2: terminal-এর নোট

**কী করবে:** `notes.js`: `node notes.js add "<লেখা>"` দেখায় `নোট যোগ হলো: <লেখা>`

- `count` দেখায় নমুনা নোটের সংখ্যা (শুরুতে 2টা আছে)
- `list` প্রতিটা নোট `1. …` আকারে
- অচেনা command-এ `চেনা command: add, list, count`। (নোট এখনো file-এ যায় না, Lesson 19-এ যাবে।)

**কোথায়:** VS Code, `js-practice/l17/mc2-notes/` folder, file `notes.js`।

**কীভাবে:**
1. `const [command, ...rest] = process.argv.slice(2);`
2. নমুনা: `const notes = ["দুধ আনা", "বিল দেওয়া"];`
3. `switch (command)`; `add`-এ `rest.join(" ")`।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/mc2-notes/notes.js add "ডাক্তারের সময় নেওয়া"` | `নোট যোগ হলো: ডাক্তারের সময় নেওয়া` |
| `node l17/mc2-notes/notes.js list` | `1. দুধ আনা` / `2. বিল দেওয়া` |
| `node l17/mc2-notes/notes.js count` | `2` |
| `node l17/mc2-notes/notes.js remove 1` | `চেনা command: add, list, count` |
| `node l17/mc2-notes/notes.js` | `চেনা command: add, list, count` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/mc2-notes/mc2-notes.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
