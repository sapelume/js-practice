# Bonus project (ঐচ্ছিক): ব্যাংক account

**কী করবে:** একটা ছোট ব্যাংক। `Account(owner)`: ব্যালান্স private `#balance` (শুরুতে 0), লেনদেনের তালিকা private `#history`। `deposit(amount)` আর `withdraw(amount)`: ঠিক হলে `true`, না হলে কিছু না বদলে `false` (amount ধনাত্মক সংখ্যা নয়, বা তোলার সময় ব্যালান্সের বেশি)। `balance()`, `history()` (কপি দেয়, আসলটা নয়

- প্রতিটা `{ type: "জমা" | "তোলা", amount }`)। `Savings extends Account`: `new Savings(owner, rate)`
- একবারে 10000-এর বেশি তোলা যায় না
- `addInterest()` ব্যালান্সের `rate`% জমা করে (গোল করে) আর সেই সংখ্যা return করে
- এই জমার ধরন `"সুদ"`, তাই `deposit(amount, type = "জমা")`।

**কোথায়:** VS Code, `js-practice/l17/project-bank/` folder, file `bank.js`।

**কীভাবে:**
1. দুটো class, এক file-এ; উপরে "কেন" comment।
2. নিয়মগুলো method-এর শুরুতে (early return)।
3. `history()`: `[...this.#history]`।
4. `Savings`-এ `withdraw` override করো, ভেতরে `super.withdraw(amount)`।
5. `addInterest`: `this.deposit(interest, "সুদ")`।
6. কোনো method-এ `console.log` নেই।
7. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| Account: deposit(500), withdraw(200), withdraw(1000), deposit(-5), deposit("100"), balance() | `"true,true,false,false,false,300"` |
| history() কপি দেয়: বাইরে push করলেও আসলটা বদলায় না | `[{"type":"জমা","amount":300},{"type":"তোলা","amount":100}]` |
| Savings 5%: deposit(20000), withdraw(12000), withdraw(8000), addInterest(), balance() | `"false,true,600,12600"` |
| সুদের লেনদেনের ধরন | `["জমা","সুদ"]` |
| বাইরে থেকে দেখা ঘর (owner ছাড়া কিছু নয়) | `"owner"` |
| `new Savings("x", 1) instanceof Account` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/project-bank/project-bank.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
