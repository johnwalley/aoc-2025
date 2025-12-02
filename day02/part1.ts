import { readInput } from "../lib/read-input";

const input = readInput("day02");

const ranges = input
  .split(",")
  .map((range) => range.split("-").map((n) => Number(n)) as [number, number]);

let sum = 0;

for (const range of ranges) {
  for (let i = range[0]; i <= range[1]; i++) {
    const str = String(i);
    const len = str.length;

    if (len % 2 === 0) {
      const sequence = str.slice(0, len / 2);

      if (sequence.repeat(2) === str) {
        sum += Number(str);
      }
    }
  }
}

console.log(sum);
