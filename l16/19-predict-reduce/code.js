const nums = [5, 10, 20];
console.log(nums.reduce((sum, n) => sum + n, 0));
console.log(nums.reduce((sum, n) => sum + n, 100));
console.log(nums.reduce((best, n) => (n > best ? n : best), nums[0]));
console.log(["ক", "খ", "গ"].reduce((text, s) => text + s, ""));
console.log(nums.reduce((count, n) => (n > 6 ? count + 1 : count), 0));
