const userInput = async function (rl) {
  const userDate = await rl.question("Enter the date (example: 31-12-2025): ");
  const date = validate(userDate.split("-"));

  if (date.status) {
    console.log();
    console.log(date.output);
    rl.close();
    return;
  } else {
    console.log();
    console.log(date.output);
    await userInput(rl);
    return;
  }
};

const validate = function (arrayOfDate) {
  const wrongFormat = { status: false, output: "Invalid date format" };
  if (arrayOfDate.length !== 3) return wrongFormat;

  const [
d, m, y
] = arrayOfDate.map((item) => {
    return Number(item);
  });

  if (d < 1) return wrongFormat;
  if (m < 1 || m > 12) return wrongFormat;
  if (y < 1 || y > 9999) return wrongFormat;

  if (m === 2) {
    if (y % 4 === 0 && d > 29) return wrongFormat;
    if (y % 4 === 1 && d > 28) return wrongFormat;
  }

  if ([
1, 3, 5, 7, 8, 10, 12
].includes(m) && d > 31) return wrongFormat;
  if ([
4, 6, 9, 11
].includes(m) && d > 30) return wrongFormat;

  return {
    status: true,
    output: `New Date Format: ${d.toString()}/${m.toString().padStart(2, "0")}/${y.toString()}`
  };
};

export default userInput;
