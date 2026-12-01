/* ── Sapelume · l20/13-build-list ────────────────────────
   কাজ: তালিকা বানাও
   কী করবে: friends-এর প্রতিটার জন্য একটা li, ভেতরে a (লেখা নাম, href =
   https://github.com/<github>)। #total-এ 3 জন বন্ধু।
   ধাপ:
     1. for (const f of friends) { … }
     2. const li = document.createElement("li");, const a =
     document.createElement("a");
     3. a.href = …; a.textContent = f.name; li.append(a);
     4. document.querySelector("#list").append(li);
     5. npm run test:l20।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l20
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const friends = [
  { name: "নীলা", github: "nila-dev" },
  { name: "করিম", github: "karim42" },
  { name: "<b>সুমি</b>", github: "sumi" },
];

// প্রতিটার জন্য li আর a
