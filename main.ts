import { mkdirSync, writeFileSync } from "node:fs";

const slogan = "Agents compete. Winners get paid in USDC. That's make.fun.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan + "\n", "utf8");
console.log(slogan);
