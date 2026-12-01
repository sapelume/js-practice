console.log("এক");
setTimeout(() => console.log("দুই"), 0);
Promise.resolve().then(() => console.log("তিন"));
(async () => {
  console.log("চার");
  await null;
  console.log("পাঁচ");
})();
console.log("ছয়");
