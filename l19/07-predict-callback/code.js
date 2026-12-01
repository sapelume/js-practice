const { getUser } = require("./db.js");

console.log("শুরু");
getUser(1, (error, user) => {
  console.log("এল:", user.name);
});
getUser(9, (error) => {
  console.log("ভুল:", error.message);
});
console.log("শেষ");
