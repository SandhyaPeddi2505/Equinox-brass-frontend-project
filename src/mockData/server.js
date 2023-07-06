/* eslint-disable no-console */
const express = require("express");
const path = require("path");

const app = express();

const fs = require('fs');

const listOfJson = [
  "location", 
  "services",
  "serviceDetails",
  "serviceGroup",
  "technicians",
];

listOfJson.map((item) => {
  app.get(`/api/${item}`, (req, res) => {
    fs.readFile(`../mockData/${item}.json`, (err, json) => {
        let obj = JSON.parse(json);
        res.json(obj);
    });
  });
})

app.listen(8888);
