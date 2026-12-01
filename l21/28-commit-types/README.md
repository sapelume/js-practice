# চ্যালেঞ্জ: commit-এর ধরন

**কী করবে:** প্রতিটা বদলের commit message শুরু হবে কোন type দিয়ে? `feat`, `fix`, `test`, `docs`, `refactor`, `chore`।

**কোথায়:** VS Code, `js-practice/l21/28-commit-types/` folder, file `answers.txt`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `task edit` command যোগ
2. খালি title-এ crash হচ্ছিল, ঠিক করলাম
3. due date-এর কিনারার 4টা test
4. README-তে install-এর ধাপ
5. cli.js-এর দুই জায়গার id-যাচাই এক function-এ
6. ESLint-এর config আর CI file
7. `--sort due` option
8. stats-এ শতাংশ ভুল গোল হচ্ছিল

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/28-commit-types/28-commit-types.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
