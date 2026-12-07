const userInput = async function (rl) {
  const userDate = await rl.question("Masukkan Tanggal (contoh: 31-12-2025): ");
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
  const [day, mon, year] = arrayOfDate;
  if (arrayOfDate.length !== 3) {
    return { status: false, output: "Format tanggal salah" };
  }

  if (day < 1 || day > 31) {
    return { status: false, output: "Format tanggal salah" };
  }

  if (mon < 1 || mon > 12) {
    return { status: false, output: "Format tanggal salah" };
  }

  if (year < 1) {
    return { status: false, output: "Format tanggal salah" };
  }

  return { status: true, output: `${day}/${mon}/${year}` };
};

export default userInput;
