import { readFileSync } from "node:fs";

const day = "day01";
const input = readFileSync(new URL(`../input/${day}.txt`, import.meta.url), "utf8");

const part1 = () => {
  return 0;
};

const part2 = () => {
  return 0;
};

console.log({ part1: part1(), part2: part2() });
