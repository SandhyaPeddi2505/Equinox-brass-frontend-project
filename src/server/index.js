// eslint-disable-next-line import/no-extraneous-dependencies
const express = require("express");
const path = require("path");
const app = express();
const { HOST } = require("@config/api-config");

console.log(process.env, "env data");

app.use(express.static("dist"));

app.get("/login-test", (req, res) => res.send("login"));

app.get("/get-test", (req, res) => res.send("get"));
app.get("/google4518a06c2aeff500.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "google4518a06c2aeff500.html"));
});

app.get("/env", (req, res) => {
  res.send(JSON.stringify(process.env, null, 2));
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

app.listen(HOST === "localhost" ? 8888 : 8080);
