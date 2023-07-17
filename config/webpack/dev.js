const webpack = require("webpack");
const { merge } = require("webpack-merge");
const Dotenv = require("dotenv-webpack");
const path = require("path");

const commonConfig = require("./common");

module.exports = merge(commonConfig, {
  plugins: [
    new webpack.DefinePlugin({
      "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV) || JSON.stringify("development")
    }),
    new Dotenv({ path: path.resolve(__dirname, `../../.env.development`) })
  ]
});
