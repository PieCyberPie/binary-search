const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const { binarySearch } = require("./binarySearchRecursive.js");
// const { binarySearch } = require("./binarySearch.js");

async function main() {
  // Create an interface for reading from the terminal
  const rl = readline.createInterface({ input, output });

  const list = [];

  // Use 'await' to pause execution until the user provides input
  let listSize = NaN;

  while (isNaN(listSize) || listSize <= 0) {
    listSize = Number(await rl.question("Enter a size of a list: "));
  }

  for (let i = 1; i < listSize + 1; i++) {
    list.push(i);
  }

  console.log(list);

  const item = Number(await rl.question("Enter a number to search for: "));

  console.log(binarySearch(list, item));
  // Always close the interface when finished
  rl.close();
}

main();
