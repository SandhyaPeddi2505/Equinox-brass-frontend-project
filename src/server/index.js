// eslint-disable-next-line import/no-extraneous-dependencies
const express = require("express");
const path = require("path");
const fs = require("fs");
const childProcess = require("child_process");
const { parse } = require("dotenv");
const { promisify } = require("util");

const exec = promisify(childProcess.exec);

const app = express();
app.disable("x-powered-by"); // For disabling the x-powered-by HTTP header in server calls. Security enhancement

const getLogFileName = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `sed_commands_${year}-${month}-${day}_${hours}-${minutes}-${seconds}.log`;
};

/*
 * Retrieves values from ECS container environment variables
 * at runtime while serving a production build deployed through CI/CD 2.0,
 * replacing the mock values used as placeholders during build time.
 */

const replaceMockEnv = async () => {
  const logFileName = getLogFileName();
  const logFilePath = path.join(__dirname, logFileName);
  const sedCommands = [];

  const envFileBuffer = fs.readFileSync("./.envs/mock.env");
  const mockEnvironmentVariables = parse(envFileBuffer);

  const keysToReplace = Object.keys(mockEnvironmentVariables); // Getting the keys of the mock environment variables
  const buildFolder = path.join(__dirname);

  // eslint-disable-next-line no-restricted-syntax
  for (const element of keysToReplace) {
    const mockValueToReplace = mockEnvironmentVariables[element]; // Getting the value of the mock environment variable
    const replaceWith = process.env[element]; // Getting the value of the environment variable from process
    const sedReplaceCommand = `grep -rl ${mockValueToReplace} ${buildFolder} | xargs sed -i 's|${mockValueToReplace}|${replaceWith}|g'`; // Creating the sed command to replace the mock value with the environment variable value
    sedCommands.push(sedReplaceCommand);

    try {
      // eslint-disable-next-line no-await-in-loop
      await exec(sedReplaceCommand);
    } catch (error) {
      console.log("server.js - replaceMockEnv - error: ", error);
    }
  }
  fs.writeFileSync(logFilePath, sedCommands.join("\n"), "utf8");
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
