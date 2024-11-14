// eslint-disable-next-line import/no-extraneous-dependencies
const express = require("express");
const path = require("path");
const app = express();
const fs = require("fs");

app.use(express.static("dist"));

app.get("/login-test", (req, res) => res.send("login"));

app.get("/get-test", (req, res) => res.send("get"));
app.get("/google4518a06c2aeff500.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "google4518a06c2aeff500.html"));
});

function writeToEnvFile() {
  const envContent = Object.entries(process.env)
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const envFilePath = path.join(__dirname, "../../.env");
  fs.writeFileSync(envFilePath, envContent, "utf8");
  console.log("Environment variables written to .env file");
}

// invoking the function
writeToEnvFile();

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
