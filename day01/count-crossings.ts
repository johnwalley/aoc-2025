import { mod } from "../lib/mod";

export function countCrossings(instructions: string[], start: number) {
  let location = start;
  let count = 0;

  for (const instruction of instructions) {
    const direction = instruction[0];
    const distance = parseInt(instruction.slice(1), 10);
    const sign = direction === "R" ? 1 : -1;

    const fullRevolutions = Math.floor(distance / 100);
    const remainder = distance % 100;

    count += fullRevolutions;

    // If we start at 0 then we don't cross 0
    if (location > 0) {
      if (sign === 1) {
        if (location + remainder >= 100) {
          count += 1;
        }
      } else {
        if (remainder >= location) {
          count += 1;
        }
      }
    }

    location = mod(location + sign * distance, 100);
  }

  return count;
}
