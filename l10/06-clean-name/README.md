# নাম পরিষ্কার করো

**কী করবে:** Phone থেকে আসা `"   karim bhai  "` পরিষ্কার করে বড় হাতে দেখাও, আর কয়টা অক্ষর তা-ও।

**কোথায়:** VS Code, `js-practice/l10/06-clean-name/` folder, file `clean.js`।

**কীভাবে:**
1. `const rawName = "   karim bhai  ";`
2. `const cleanName = rawName.trim().toUpperCase();`
3. দেখাও `cleanName`, তারপর `` `অক্ষর: ${cleanName.length}` ``।
4. Test।

**ঠিক হলে:**
```text
KARIM BHAI
অক্ষর: 10
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/06-clean-name/06-clean-name.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
