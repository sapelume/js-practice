# দারোয়ান বসাও: guard

**কী করবে:** নাম খালি হলে `নাম দিতে হবে`; বক্স 1–20-এর বাইরে হলে `বক্স এক থেকে বিশের মধ্যে হতে হবে`। দুটোই `console.error` দিয়ে, তারপর `process.exit(1)`। সব ঠিক হলে `অর্ডার নেওয়া হলো`।

**কোথায়:** VS Code, `js-practice/l11/13-guard/` folder, file `guard.js`।

**কীভাবে:**
1. প্রতিটা ভুলের জন্য আলাদা `if`, উপরে।
2. ভেতরে `console.error(…)` আর `process.exit(1)`।
3. সবার নিচে, if ছাড়া, "অর্ডার নেওয়া হলো"।
4. `node l11/13-guard/guard.js` চালিয়ে তারপর `echo $?` দিয়ে exit code দেখো। শেষে `npm run test:l11`।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `name = "   "`, `boxes = 2` | ভুলের বার্তা (`console.error`) "নাম দিতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 0` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 25` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 2` | `অর্ডার নেওয়া হলো` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/13-guard/13-guard.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
