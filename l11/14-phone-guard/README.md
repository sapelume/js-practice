# তৃতীয় দারোয়ান: phone

**কী করবে:** `13-guard`-এর মতোই, সাথে আরেকটা: phone খালি (trim-এর পরে) হলে `phone নম্বর দিতে হবে`।

**কোথায়:** VS Code, `js-practice/l11/14-phone-guard/` folder, file `guard3.js`।

**কীভাবে:**
1. আগের দুই guard লেখো।
2. তৃতীয় guard: `phone.trim() === ""`।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `name = "   "`, `boxes = 2` | ভুলের বার্তা (`console.error`) "নাম দিতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 0` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 25` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 2`, `phone = "  "` | ভুলের বার্তা (`console.error`) "phone নম্বর দিতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `boxes = 2`, `phone = "01712345678"` | `অর্ডার নেওয়া হলো` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/14-phone-guard/14-phone-guard.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
