# চ্যালেঞ্জ: গভীর কপি দিয়ে খসড়া

**কী করবে:** নিচে `order` দেওয়া আছে। `const draft = …` দিয়ে এমন কপি বানাও যাতে `draft.customer.name` বদলালেও `order` না বদলায়। তারপর `draft.customer.name = "সুমি"` করে দুটো লাইন দেখাও: `order: নীলা` আর `draft: সুমি`।

**কোথায়:** VS Code, `js-practice/l15/28-deep/` folder, file `deep.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l15/28-deep/deep.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `order: নীলা` / `draft: সুমি` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/28-deep/28-deep.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
