import { readInput } from "../lib/read-input";
import { countCrossings } from "./count-crossings";

const input = readInput("day01");

const instructions = input.split("\n");

const amount = countCrossings(instructions, 50);

console.log(amount);


