// eslint-disable-next-line import/no-extraneous-dependencies
const express = require("express");
const path = require("path");
const { parse } = require("dotenv");
const fs = require("fs");

const app = express();
const { exec } = require("child_process");

const getLogFileName = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `sed_commands_${year}-${month}-${day}_${hours}-${minutes}-${seconds}.log`;
};

const replaceMockEnv = () => {
  if (process.env.NODE_ENV !== "dev") {
    const logFileName = getLogFileName();
    const logFilePath = path.join(__dirname, logFileName);
    const sedCommands = [];

    const envFileBuffer = fs.readFileSync("./.envs/mock.env");
    const mockEnvironmentVariables = parse(envFileBuffer);
    const keysToReplace = Object.keys(mockEnvironmentVariables);

    for (const element of keysToReplace) {
      const mockValueToReplace = mockEnvironmentVariables[element];
      const replaceWith = process.env[element];

      const command1 = `find ./dist -type f -exec sed -i 's|${mockValueToReplace}|${replaceWith}|g' {} +`;
      const command2 = `find . -type f -not -path "./node_modules/*" -exec sed -i 's|${mockValueToReplace}|${replaceWith}|g' {} +`;

      sedCommands.push(command1);
      sedCommands.push(command2);

      exec(command1);
      exec(command2);
    }

    fs.writeFileSync(logFilePath, sedCommands.join("\n"), "utf8");
  }
};
replaceMockEnv();

app.use(express.static("dist"));

app.get("/login-test", (req, res) => res.send("login"));

app.get("/google4518a06c2aeff500.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "google4518a06c2aeff500.html"));
});

app.get("/*", (req, res) => {
  res.sendFile("index.html", { root: "dist/" });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.status(500).send(`${err.stack} : ${__dirname} : ${path.dirname(__filename)}`);
});

app.listen(8080);
