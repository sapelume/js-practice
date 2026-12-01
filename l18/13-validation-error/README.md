# ValidationError বানাও

**কী করবে:** `class ValidationError extends Error`: `constructor(field, message)`

- `name` = `"ValidationError"`, আর `field` (কোন ঘরে ভুল)। তারপর `validateTask(input)`: title খালি বা লেখা নয় → `ValidationError("title", "task-এর নাম খালি রাখা যাবে না")`
- priority low/medium/high নয় → `ValidationError("priority", "priority হতে হবে low, medium বা high, পেলাম <মান>")`
- ঠিক হলে `{ title (trim করা), priority }`।

**কোথায়:** VS Code, `js-practice/l18/13-validation-error/` folder, file `validate.js`।

**কীভাবে:**
1. `class ValidationError extends Error {`
2. constructor-এ প্রথমে `super(message)`, তারপর `this.name` আর `this.field`।
3. `validateTask`-এ দুটো যাচাই, শুরুতে।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `validateTask({ title: "  বাজার করা ", priority: "high" })`: name | field | message | instanceof ValidationError | instanceof Error | `"error হয়নি: {\"title\":\"বাজার করা\",\"priority\":\"high\"}"` |
| `validateTask({ title: "   ", priority: "high" })`: name | field | message | instanceof ValidationError | instanceof Error | `"ValidationError | title | task-এর নাম খালি রাখা যাবে না | true | true"` |
| `validateTask({ priority: "low" })`: name | field | message | instanceof ValidationError | instanceof Error | `"ValidationError | title | task-এর নাম খালি রাখা যাবে না | true | true"` |
| `validateTask({ title: "রান্না", priority: "urgent" })`: name | field | message | instanceof ValidationError | instanceof Error | `"ValidationError | priority | priority হতে হবে low, medium বা high, পেলাম urgent | true | true"` |
| stack-এর প্রথম লাইনে নিজের নাম | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/13-validation-error/13-validation-error.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
