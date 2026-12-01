# GitHub Actions: প্রতিটা push-এ test

**কী করবে:** task-manager-এর জন্য CI file লেখো। (আসল repo-তে এটা থাকবে `.github/workflows/ci.yml`-এ

- এখানে folder-এ `ci.yml`।) main-এ push আর প্রতিটা pull request-এ চলবে
- ubuntu-তে: code নামানো (`actions/checkout@v4`), Node 22 (`actions/setup-node@v4`, `cache: npm`), তারপর `npm ci`, `npm run lint`, `npm test`।

**কোথায়:** VS Code, `js-practice/l21/26-ci/` folder, file `ci.yml`।

**কীভাবে:**
1. YAML-এ space গুরুত্বপূর্ণ: tab নয়, 2 space। card-এর ধাপ ২ দেখে নিজে টাইপ করো (copy-paste করলেও প্রতিটা লাইনের মানে বুঝে নিও)।
2. `on:` এর নিচে `push:` (branches: [main]) আর `pull_request:`।
3. `jobs:` → `test:` → `runs-on: ubuntu-latest` → `steps:`।
4. প্রতিটা ধাপ `- uses: …` বা `- run: …`। `actions/setup-node@v4`-এর নিচে `with:` দিয়ে `node-version: 22` আর `cache: npm`।
5. `npm run test:l21`।

**ঠিক হলে:**
test file-এ এগুলো খোঁজে: push (main) আর pull_request, `runs-on: ubuntu-latest`, `actions/checkout@v4`, `actions/setup-node@v4` আর `node-version: 22`, `npm ci`, `npm run lint`, `npm test`, আর কোনো tab নেই।

আসল repo-তে push করলে GitHub-এর **Actions** tab-এ হলুদ → সবুজ ✔ (বা লাল ✖)।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/26-ci/26-ci.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
