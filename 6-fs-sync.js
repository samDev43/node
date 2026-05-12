const { readFileSync, writeFileSync } = require('fs');

const first = readFileSync("./context/first.txt", "utf8")
const second = readFileSync("./context/second.txt", "utf8")

console.log(second, first);
// console.log(readFileSync("./context/first.txt", "utf8"));
writeFileSync("./context/result.txt", `Here is the result: ${first}, ${second}, `, {flag: "a"})