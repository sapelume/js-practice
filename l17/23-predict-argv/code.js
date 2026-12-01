const [command, ...rest] = process.argv.slice(2);
console.log(command);
console.log(rest.length);
console.log(rest.join(" | "));
