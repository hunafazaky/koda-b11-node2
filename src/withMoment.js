import moment from "moment";

const userInput = async function (rl) {
  const userDate = await rl.question("Masukkan Tanggal (contoh: 31-12-2025): ");
  const isValid = moment(userDate, "DD-MM-YYYY", true).isValid();

  if (isValid) {
    console.log();
    const [
day, mon, year
] = userDate.split("-");
    console.log(`${day}/${mon}/${year}`);
    console.log("=========================");
    console.log();
    return;
  } else {
    console.log();
    console.log("Format tanggal salah");
    await userInput(rl);
    return;
  }
};

export default userInput;
