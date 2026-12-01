# চ্যালেঞ্জ: অর্ডার code-এর ছাঁচ

**কী করবে:** অর্ডার code: দুটো বড় হাতের ইংরেজি অক্ষর, একটা dash, চারটা অঙ্ক (`SA-0412`)। মিললে `code ঠিক আছে`, না মিললে `code-এর আকার ঠিক নয়` (guard)।

**কোথায়:** VS Code, `js-practice/l11/32-order-code/` folder, file `ordercode.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `code = "SA-0412"` | `code ঠিক আছে` |
| `code = "sa-0412"` | ভুলের বার্তা (`console.error`) "code-এর আকার ঠিক নয়…", exit code 1 |
| `code = "SA0412"` | ভুলের বার্তা (`console.error`) "code-এর আকার ঠিক নয়…", exit code 1 |
| `code = "SA-04123"` | ভুলের বার্তা (`console.error`) "code-এর আকার ঠিক নয়…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/32-order-code/32-order-code.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
