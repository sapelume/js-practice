# চ্যালেঞ্জ: error থেকে উত্তর

**কী করবে:** Module 4-এর Express-এর ছোট মহড়া। `ValidationError` আর `NotFoundError` class (দুটোই `constructor(message)`, নিজের name), আর `toResponse(fn)`: `fn()` ডাকে। সফল হলে `{ status: 200, body: <মান> }`

- ValidationError → `{ status: 400, body: <message> }`
- NotFoundError → 404
- অন্য যেকোনো error → `{ status: 500, body: "ভেতরে সমস্যা হয়েছে" }` (ভেতরের message বাইরে দেখাবে না)।

**কোথায়:** VS Code, `js-practice/l18/16-to-response/` folder, file `respond.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `toResponse(() => ["বাজার", "রান্না"])` | `{"status":200,"body":["বাজার","রান্না"]}` |
| `toResponse(() => { throw new ValidationError("নাম খালি"); })` | `{"status":400,"body":"নাম খালি"}` |
| `toResponse(() => { throw new NotFoundError("id 9 নেই"); })` | `{"status":404,"body":"id 9 নেই"}` |
| `toResponse(() => { null.title; })` | `{"status":500,"body":"ভেতরে সমস্যা হয়েছে"}` |
| `new NotFoundError("x").name` | `"NotFoundError"` |
| `new ValidationError("x") instanceof Error` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/16-to-response/16-to-response.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
