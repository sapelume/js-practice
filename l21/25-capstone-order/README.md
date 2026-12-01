# Capstone-এর পথ, ক্রমে

**কী করবে:** নিচের কাজগুলো কোন ক্রমে করবে? প্রতিটার পাশে ক্রমের সংখ্যা (1–7) লেখো, প্রশ্নের ক্রমে।

**কোথায়:** VS Code, `js-practice/l21/25-capstone-order/` folder, file `answers.txt`।

**কীভাবে:**
1. এই folder-এর `README.md` খুলে প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা কাজের পাশে ক্রমের সংখ্যা (1 থেকে 7), এক লাইনে একটা, প্রশ্নের ক্রমে (নমুনার মতো)।
3. `npm run test:l21`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. PR খোলা, description-এ `Closes #n`
2. GitHub-এ Issue, checklist সহ
3. `git tag v1.0.0` আর `git push --tags`
4. `git switch -c feature/capstone`
5. প্রতিদিন ছোট commit (`feat:`, `test:`, `fix:`)
6. Actions সবুজ হলে merge
7. README আর CI-এর file

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/25-capstone-order/25-capstone-order.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
