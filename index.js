import readline from "node:readline/promises";
import withMoment from "./src/withMoment.js";
import withoutMoment from "./src/withoutMoment.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

try {
  console.log("┌───────────────────┐");
  console.log("│ With Moment.js    │");
  console.log("└───────────────────┘");
  await withMoment(rl);
  console.log("┌───────────────────┐");
  console.log("│ Without Moment.js │");
  console.log("└───────────────────┘");
  await withoutMoment(rl);
  rl.close();
} catch (error) {
  console.log(error);
}
