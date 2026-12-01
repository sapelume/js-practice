# রোজের কাজ

**কী করবে:** উপরের `Task` class ঠিক আছে। তার উপর `RepeatingTask` বানাও: `new RepeatingTask(title, everyDays)`; `describe()` return করে `"<title>: প্রতি <everyDays> দিনে"`।

**কোথায়:** VS Code, `js-practice/l17/09-repeating/` folder, file `repeating.js`।

**কীভাবে:**
1. `class RepeatingTask extends Task`
2. constructor-এর প্রথম লাইনে `super(title);`
3. তারপর `this.everyDays = everyDays;`
4. `describe()` method: template literal।
5. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `new RepeatingTask("গাছে পানি", 1).describe()` | `"গাছে পানি: প্রতি 1 দিনে"` |
| `new RepeatingTask("বিল দেওয়া", 30).describe()` | `"বিল দেওয়া: প্রতি 30 দিনে"` |
| `new RepeatingTask("ঘর মোছা", 7).done` | `false` |
| `new RepeatingTask("ওষুধ", 1) instanceof Task` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/09-repeating/09-repeating.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
