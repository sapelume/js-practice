# নতুন কাজের যাচাই: title আর priority

**কী করবে:** Card-এর তিন নিয়ম: title (trim-এর পরে) খালি নয়, অন্তত 3 অক্ষর; priority শুধু `low`/`medium`/`high`। ভুলে guard, ঠিক হলে `যোগ হলো: <title> (<priority>)`।

**কোথায়:** VS Code, `js-practice/l11/25-validate/` folder, file `validate.js`।

**কীভাবে:**
1. `const title = newTitle.trim();`
2. তিনটা guard, Guide-এর বার্তা হুবহু।
3. শেষে template literal দিয়ে "যোগ হলো"।
4. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `title = "   "`, `priority = "high"` | ভুলের বার্তা (`console.error`) "title খালি রাখা যাবে না…", exit code 1 |
| `title = " অ"`, `priority = "high"` | ভুলের বার্তা (`console.error`) "title অন্তত 3 অক্ষরের হতে হবে…", exit code 1 |
| `title = "বাজার থেকে মুরগি আনা"`, `priority = "urgent"` | ভুলের বার্তা (`console.error`) "priority হবে low, medium বা high…", exit code 1 |
| `title = "বাজার থেকে মুরগি আনা"`, `priority = "high"` | `যোগ হলো: বাজার থেকে মুরগি আনা (high)` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/25-validate/25-validate.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
