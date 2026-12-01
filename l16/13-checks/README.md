# হ্যাঁ না প্রশ্ন

**কী করবে:** দুটো function: `anyUrgent(tasks)`: অন্তত একটা `high` priority আর শেষ-না-হওয়া কাজ আছে কি না; `allDone(tasks)`: সব শেষ কি না, কিন্তু **খালি তালিকায় false** (কিছুই নেই, তাই "সব শেষ" বলবে না)।

**কোথায়:** VS Code, `js-practice/l16/13-checks/` folder, file `checks.js`।

**কীভাবে:**
1. `tasks.some((t) => …)`
2. `tasks.length > 0 && tasks.every((t) => t.done)`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `anyUrgent([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `true` |
| `anyUrgent([{"id": 2, "title": "রান্না", "priority": "medium", … "done": false, "due": "2026-12-05"}])` | `false` |
| `allDone([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `false` |
| `allDone([{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}])` | `true` |
| `allDone([])` | `false` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/13-checks/13-checks.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
