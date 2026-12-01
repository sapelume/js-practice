# Email-এর সাধারণ আকার

**কী করবে:** Card-এর সাধারণ email ছাঁচ দিয়ে: মিললে `email ঠিক আছে`, না মিললে `email-এর আকার ঠিক নয়` (guard)। আগে `trim()`।

**কোথায়:** VS Code, `js-practice/l11/30-email/` folder, file `email.js`।

**কীভাবে:**
1. `const simpleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;`
2. trim করে test।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `email = "rina@gmail.com"` | `email ঠিক আছে` |
| `email = "  rina@gmail.com "` | `email ঠিক আছে` |
| `email = "rina@gmail"` | ভুলের বার্তা (`console.error`) "email-এর আকার ঠিক নয়…", exit code 1 |
| `email = "rina gmail.com"` | ভুলের বার্তা (`console.error`) "email-এর আকার ঠিক নয়…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/30-email/30-email.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
