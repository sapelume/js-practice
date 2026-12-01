const nums = [3, 8, 1];
console.log(nums.some((n) => n > 5));
console.log(nums.every((n) => n > 0));
console.log([].every((n) => n > 100));
console.log([].some((n) => n > 0));
let seen = 0;
nums.some((n) => {
  seen++;
  return n > 5;
});
console.log(seen);
