import readline from "node:readline/promises";
import withMoment from "./withMoment.js";
import withoutMoment from "./withoutMoment.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

try {
  // await withMoment(rl);
  await withoutMoment(rl);
} catch (error) {
  console.log(error);
}
