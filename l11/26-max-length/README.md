# চতুর্থ নিয়ম: খুব লম্বা title নয়

**কী করবে:** `25-validate`-এর তিন নিয়ম, সাথে title 60 অক্ষরের বেশি হলে `title 60 অক্ষরের মধ্যে রাখো`।

**কোথায়:** VS Code, `js-practice/l11/26-max-length/` folder, file `maxlen.js`।

**কীভাবে:**
1. আগের তিন guard।
2. চতুর্থ guard: `title.length > 60`।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `title = "   "`, `priority = "high"` | ভুলের বার্তা (`console.error`) "title খালি রাখা যাবে না…", exit code 1 |
| `title = " অ"`, `priority = "high"` | ভুলের বার্তা (`console.error`) "title অন্তত 3 অক্ষরের হতে হবে…", exit code 1 |
| `title = "(61 অক্ষর)"`, `priority = "low"` | ভুলের বার্তা (`console.error`) "title 60 অক্ষরের মধ্যে রাখো…", exit code 1 |
| `title = "(ঠিক 60 অক্ষর)"`, `priority = "low"` | `যোগ হলো: … (low)` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/26-max-length/26-max-length.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
