const boxen = require("boxen");
const chalk = require("chalk");
const stripAnsi = require("strip-ansi");
const data = require("./lib/data");

function buildCard() {
  // Title
  const rawTitle = `☆ ${data.name} ☆`;
  const coloredTitle = chalk.bold.green(rawTitle); // name in green

  // Highlighted username parts
  const emailUser = chalk.magentaBright("luyuez"); // only username colored
  const emailFull = `${emailUser}@outlook.com`;

  const githubUser = chalk.magentaBright("lu7ue"); // only username colored
  const githubFull = `https://github.com/${githubUser}`;

  // Middle info block (left aligned)
  const infoLines = [
    `${chalk.cyan("Email:")}     ${emailFull}`,
    `${chalk.cyan("Role:")}      ${chalk.white(data.role)}`,
    `${chalk.cyan("Location:")}  ${chalk.white(data.location)}`,
    `${chalk.cyan("Org:")}       ${chalk.white(data.org)}`,
    `${chalk.cyan("GitHub:")}    ${githubFull}`,
  ];

  // Footer lines (left aligned, italic + gray)
  const footerLines = [
    chalk.gray(chalk.italic("Open to job opportunities!!")),
    chalk.gray(chalk.italic("Please reach out me via the contact info above.")),
  ];

  // Determine max visible width
  let maxWidth = stripAnsi(coloredTitle).length;

  for (const line of infoLines) {
    const len = stripAnsi(line).length;
    if (len > maxWidth) maxWidth = len;
  }
  for (const line of footerLines) {
    const len = stripAnsi(line).length;
    if (len > maxWidth) maxWidth = len;
  }

  // Center the title
  const titleLen = stripAnsi(coloredTitle).length;
  const titlePad = Math.floor((maxWidth - titleLen) / 2);
  const centeredTitle = " ".repeat(titlePad) + coloredTitle;

  // Combine all content
  const fullContent = [
    centeredTitle,
    "",
    ...infoLines,
    "",
    ...footerLines,
  ].join("\n");

  // Create the box
  const card = boxen(fullContent, {
    padding: 1,
    margin: 0,
    borderStyle: "round",
    borderColor: "gray",
  });

  // Center the whole box in terminal
  const width = process.stdout.columns || 80;
  const centeredCard = card
    .split("\n")
    .map((line) => {
      const visible = stripAnsi(line).length;
      const left = Math.floor((width - visible) / 2);
      return " ".repeat(Math.max(0, left)) + line;
    })
    .join("\n");

  return centeredCard;
}

module.exports = { buildCard };
