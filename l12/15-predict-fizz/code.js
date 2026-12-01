for (let box = 9; box <= 15; box++) {
  if (box % 3 === 0) {
    console.log(`${box} মিষ্টি`);
  } else if (box % 15 === 0) {
    console.log(`${box} মিষ্টি-দই`);
  } else if (box % 5 === 0) {
    console.log(`${box} দই`);
  }
}
