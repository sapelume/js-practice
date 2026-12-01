const w = "abc";
for (let i = 0; i <= w.length; i++) {
  console.log(w[i]);
}
let r = "";
for (const ch of "ok") {
  r = ch + r;
}
console.log(r);
