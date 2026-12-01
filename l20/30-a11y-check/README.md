# সবার জন্য: ঠিক না ভুল?

**কী করবে:** প্রতিটা অভ্যাস লেখো `ঠিক` বা `ভুল`।

**কোথায়:** VS Code, `js-practice/l20/30-a11y-check/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l20`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. click-এ কাজ করে এমন জিনিসে `<div>` আর click listener
2. বদলে যাওয়া status message-এ `aria-live="polite"`
3. focus-এর outline CSS দিয়ে মুছে ফেলা, দেখতে সুন্দর লাগে বলে
4. form-এর ভুলের message input-এর সাথে `aria-describedby` দিয়ে জোড়া
5. dark mode button-এ `aria-pressed` বদলানো
6. শুধু লাল রং দিয়ে ভুল বোঝানো, কোনো লেখা ছাড়া
7. ভুল হলে প্রথম ভুল ঘরে `focus()`

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/30-a11y-check/30-a11y-check.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
