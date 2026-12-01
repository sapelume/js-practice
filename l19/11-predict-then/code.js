console.log("এক");
Promise.resolve("দুই").then((v) => console.log(v));
new Promise((resolve) => {
  console.log("তিন");
  resolve("চার");
}).then((v) => console.log(v));
console.log("পাঁচ");
