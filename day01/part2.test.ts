import { describe, expect, test } from "bun:test";
import { countCrossings } from "./count-crossings";

describe("countCrossings", () => {
  test("example", () => {
    const instructions = [
      "L68",
      "L30",
      "R48",
      "L5",
      "R60",
      "L55",
      "L1",
      "L99",
      "R14",
      "L82",
    ];
    expect(countCrossings(instructions, 50)).toBe(6);
  });

  test("case A", () => {
    const instructions = ["L52", "R4", "R397", "R10"];
    expect(countCrossings(instructions, 50)).toBe(6);
  });

  test("case B", () => {
    const instructions = ["R52", "L4", "L100"];
    expect(countCrossings(instructions, 50)).toBe(3);
  });
});
