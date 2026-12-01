function checkAge(age) {
  console.log("যাচাই:", age);
  if (age < 18) throw new Error("বয়স কম");
  console.log("ঠিক আছে");
  return true;
}

console.log("শুরু");
checkAge(20);
checkAge(15);
checkAge(30);
console.log("শেষ");
