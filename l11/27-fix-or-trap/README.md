# "urgent"-ও পার হয়ে যায় কেন?

**কী করবে:** যাচাই লেখা আছে, কিন্তু ভুল priority (`urgent`) দিলেও "যোগ হলো" আসে। ফাঁদটা খুঁজে ঠিক করো।

**কোথায়:** VS Code, `js-practice/l11/27-fix-or-trap/` folder, file `ortrap.js`।

**কীভাবে:**
1. `urgent` দিয়ে চালাও।
2. `newPriority === "low" || "medium"`-এ `"medium"` নিজে কী? (Topic 3: truthy)
3. প্রতিটা তুলনা পুরো লেখো।
4. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `title = "বাজার থেকে মুরগি আনা"`, `priority = "urgent"` | ভুলের বার্তা (`console.error`) "priority হবে low, medium বা high…", exit code 1 |
| `title = "বাজার থেকে মুরগি আনা"`, `priority = "high"` | `যোগ হলো: বাজার থেকে মুরগি আনা (high)` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/27-fix-or-trap/27-fix-or-trap.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
