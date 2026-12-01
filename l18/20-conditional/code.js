let balance = 1000;
let warnings = 0;
for (let day = 1; day <= 365; day++) {
  const income = day % 7 === 5 ? 0 : 120;
  const cost = 100 + (day % 30);
  balance += income - cost;
  if (balance < 0) warnings++;
}
console.log(balance, warnings);
