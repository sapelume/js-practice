# Backup নিজে নিজে বদলায়

**কী করবে:** `makeBackup(list)` একটা আলাদা কপি দেওয়ার কথা, যাতে পরে আসল তালিকা বদলালেও backup আগের মতো থাকে। কিন্তু থাকে না। সারাও।

**কোথায়:** VS Code, `js-practice/l14/27-fix-backup/` folder, file `backup.js`।

**কীভাবে:**
1. backup নিয়ে আসল তালিকায় push করে দেখো।
2. `=` কি কপি বানায়?
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `(() => { const t = ['ক', 'খ']; const b = makeBackup(t); t.push('গ'); return JSON.stringify(b); })()` | `"[\"ক\",\"খ\"]"` |
| `(() => { const t = []; return makeBackup(t) === t; })()` | `false` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/27-fix-backup/27-fix-backup.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
