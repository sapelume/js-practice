# বাংলাদেশের mobile নম্বর যাচাই

**কী করবে:** নম্বর `/^01[3-9]\d{8}$/` ছাঁচে মিললে `নম্বর ঠিক আছে`; না মিললে guard: `phone নম্বর 01 দিয়ে শুরু, 11 অঙ্কের হতে হবে`।

**কোথায়:** VS Code, `js-practice/l11/29-phone/` folder, file `phone.js`।

**কীভাবে:**
1. `const bdPhone = /^01[3-9]\d{8}$/;`
2. `if (!bdPhone.test(phone)) { console.error(…); process.exit(1); }`
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `phone = "01712345678"` | `নম্বর ঠিক আছে` |
| `phone = "01512345678"` | `নম্বর ঠিক আছে` |
| `phone = "0171234567"` | ভুলের বার্তা (`console.error`) "phone নম্বর 01 দিয়ে শুরু…", exit code 1 |
| `phone = "01212345678"` | ভুলের বার্তা (`console.error`) "phone নম্বর 01 দিয়ে শুরু…", exit code 1 |
| `phone = "017-12345678"` | ভুলের বার্তা (`console.error`) "phone নম্বর 01 দিয়ে শুরু…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/29-phone/29-phone.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
