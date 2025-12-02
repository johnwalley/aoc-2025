import { mod } from "../lib/mod";
import { readInput } from "../lib/read-input";

const input = readInput("day01");

const instructions = input.split("\n");

let location = 50;
let count = 0;

for (const instruction of instructions) {
  const direction = instruction[0];
  const distance = parseInt(instruction.slice(1), 10);

  location = mod(location + (direction === "R" ? 1 : -1) * distance, 100);

  if (location === 0) {
    count += 1;
  }
}

console.log(count);
