function average(marks) {
  let sum = 0;
  for (let i = 0; i <= marks.length; i++) {
    sum += marks[i];
  }
  return sum / marks.length;
}

console.log(average([70, 80, 90]));
console.log(average([55, 65]));
