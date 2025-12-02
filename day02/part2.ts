import { readInput } from "../lib/read-input";

const input = readInput("day02");

const ranges = input
  .split(",")
  .map((range) => range.split("-").map((n) => Number(n)) as [number, number]);

let sum = 0;

for (const [start, end] of ranges) {
  for (let i = start; i <= end; i++) {
    const str = String(i);
    const len = str.length;

    for (let j = 2; j <= len; j++) {
      const sequence = str.slice(0, Math.floor(len / j));

      if (sequence.repeat(j) === str) {
        sum += i;
        break;
      }
    }
  }
}

console.log(sum);
