# Bonus project (ঐচ্ছিক): ভাঙা calculator সারানো

**কী করবে:** `node calc.js 12 + 5` দেখায় `12 + 5 = 125`! আর ভুল input-এ কখনো `undefined`, কখনো `Infinity`, কখনো সব ভেঙে পড়ে। সারাও, যাতে নিচের টেবিল হুবহু মেলে।

- চিহ্ন: `+`, `-`, `x` (গুণ

- terminal-এ `*`-এর অন্য মানে আছে), `/`।
- ফল 2 দশমিক ঘর পর্যন্ত গোল (`Math.round(x * 100) / 100`)।
- ভুলে: message `console.error`-এ, stdout-এ কিছু নয়, exit code 1।
- নিজের `ValidationError`
- অচেনা error আবার throw।

**কোথায়:** VS Code, `js-practice/l18/project-calculator/` folder, file `calc.js`।

**কীভাবে:**
1. আগে নিজে চালিয়ে দেখো, কোন কোন ভুল আসে; খাতায় তালিকা।
2. `ValidationError` class।
3. `toNumber(text)`: সংখ্যা নয় হলে throw।
4. `calculate`: 0 দিয়ে ভাগ আর অচেনা চিহ্নে throw।
5. `main(args)`: সংখ্যা গোনো, তারপর toNumber, calculate, গোল।
6. নিচে try/catch, console.error, process.exitCode।
7. watch mode-এ কাজ, শেষে commit `fix: calculator errors`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | stdout (`console.log`) | stderr (`console.error`) | exit code |
|---|---|---|---|
| `node calc.js 12 + 5` | `12 + 5 = 17` | (কিছু না) | 0 |
| `node calc.js 12 - 20` | `12 - 20 = -8` | (কিছু না) | 0 |
| `node calc.js 6 x 7` | `6 x 7 = 42` | (কিছু না) | 0 |
| `node calc.js 10 / 4` | `10 / 4 = 2.5` | (কিছু না) | 0 |
| `node calc.js 10 / 3` | `10 / 3 = 3.33` | (কিছু না) | 0 |
| `node calc.js -4 x 2.5` | `-4 x 2.5 = -10` | (কিছু না) | 0 |
| `node calc.js 5 / 0` | (কিছু না) | `0 দিয়ে ভাগ করা যায় না` | 1 |
| `node calc.js 5 % 2` | (কিছু না) | `অচেনা চিহ্ন: % (চলে: + - x /)` | 1 |
| `node calc.js abc + 1` | (কিছু না) | `"abc" সংখ্যা নয়` | 1 |
| `node calc.js 7 +` | (কিছু না) | `ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5` | 1 |
| `node calc.js` | (কিছু না) | `ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5` | 1 |
| `node calc.js 1 + 2 3` | (কিছু না) | `ব্যবহার: node calc.js <সংখ্যা> <চিহ্ন> <সংখ্যা>, যেমন node calc.js 12 + 5` | 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/project-calculator/project-calculator.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
