# Mini code: website-এর অর্ডার form যাচাই

**কী করবে:** Form থেকে নাম, phone আর বক্স (লেখা হয়ে) আসে। তিন guard: নাম খালি নয়; phone ছাঁচে মেলে; বক্স `Number()` করে NaN নয় আর 1–20। সব ঠিক হলে এক লাইনের ছোট বার্তা।

**কোথায়:** VS Code, `js-practice/l11/mc2-form/` folder, file `form.js`।

**কীভাবে:**
1. নাম `trim`।
2. phone: `/^01[3-9]\d{8}$/`।
3. বক্স: `Number(boxesText)`, তারপর `Number.isNaN(boxes) || boxes < 1 || boxes > 20`।
4. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `name = "সুমি আপা"`, `phone = "01712345678"`, `boxes = "3"` | `অর্ডার: সুমি আপা, 3 বক্স, 01712345678` |
| `name = " "`, `phone = "01712345678"`, `boxes = "3"` | ভুলের বার্তা (`console.error`) "নাম দিতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `phone = "0171"`, `boxes = "3"` | ভুলের বার্তা (`console.error`) "phone নম্বর ঠিক নয়…", exit code 1 |
| `name = "সুমি আপা"`, `phone = "01712345678"`, `boxes = "তিন"` | ভুলের বার্তা (`console.error`) "বক্স 1 থেকে 20-এর মধ্যে সংখ্যা হতে হবে…", exit code 1 |
| `name = "সুমি আপা"`, `phone = "01712345678"`, `boxes = "0"` | ভুলের বার্তা (`console.error`) "বক্স 1 থেকে 20-এর মধ্যে সংখ্যা হতে হবে…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/mc2-form/mc2-form.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
