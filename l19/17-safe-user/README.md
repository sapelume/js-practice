# await সহ try/catch

**কী করবে:** `safeName(id)`: user-এর নাম; user না থাকলে (`NotFoundError`) `null`; অন্য যেকোনো error আবার throw (চুপ করানো নয়)।

**কোথায়:** VS Code, `js-practice/l19/17-safe-user/` folder, file `safe.js`।

**কীভাবে:**
1. `async function safeName(id) { try { const user = await getUser(id); return user.name; } catch (error) { … } }`
2. catch-এ: `if (error instanceof NotFoundError) return null; throw error;`
3. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await safeName(1)` | `"রিনা"` |
| `await safeName(9)` | `null` |
| `await safeName(0)` (অচেনা error উপরে যায়) | `"Error: database-এর সাথে যোগাযোগ নেই"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/17-safe-user/17-safe-user.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
