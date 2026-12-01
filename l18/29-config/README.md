# চ্যালেঞ্জ: শুরুতেই config যাচাই

**কী করবে:** Server চালুর আগে config যাচাই (Module 4-এ লাগবে)। `checkConfig(env)`: সব সমস্যা **একসাথে** জমাও, তারপর একটা `ValidationError` (class দেওয়া আছে): message `config-এ <n>টা সমস্যা: <সমস্যা১>; <সমস্যা২>`, আর `problems` ঘরে array। সমস্যা না থাকলে `{ port, dbUrl, mode }`।

| ঘর | নিয়ম | সমস্যার লেখা |
|---|---|---|
| `PORT` | 1–65535-এর পূর্ণ সংখ্যা | `PORT হতে হবে 1 থেকে 65535` |
| `DB_URL` | থাকতে হবে, খালি নয় | `DB_URL নেই` |
| `MODE` | না থাকলে `"dev"`; থাকলে `dev` বা `prod` | `MODE হতে হবে dev বা prod` |

**কোথায়:** VS Code, `js-practice/l18/29-config/` folder, file `config.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `checkConfig({ PORT: "3000", DB_URL: "postgres://localhost/tasks" })` | `"error হয়নি: {\"port\":3000,\"dbUrl\":\"postgres://localhost/tasks\",\"mode\":\"dev\"}"` |
| `checkConfig({ PORT: "8080", DB_URL: "x", MODE: "prod" })` | `"error হয়নি: {\"port\":8080,\"dbUrl\":\"x\",\"mode\":\"prod\"}"` |
| `checkConfig({ PORT: "abc", DB_URL: "x" })` | `"ValidationError: config-এ 1টা সমস্যা: PORT হতে হবে 1 থেকে 65535"` |
| `checkConfig({ PORT: "70000", DB_URL: "", MODE: "test" })` | `"ValidationError: config-এ 3টা সমস্যা: PORT হতে হবে 1 থেকে 65535; DB_URL নেই; MODE হতে হবে dev বা prod"` |
| `checkConfig({})` | `"ValidationError: config-এ 2টা সমস্যা: PORT হতে হবে 1 থেকে 65535; DB_URL নেই"` |
| problems ঘর | `["PORT হতে হবে 1 থেকে 65535","DB_URL নেই"]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/29-config/29-config.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
