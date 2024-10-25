const webpack = require("webpack");
const Dotenv = require("dotenv-webpack");
const { merge } = require("webpack-merge");
const commonConfig = require("./common");

module.exports = merge(commonConfig, {
  plugins: [
    new webpack.DefinePlugin({
      "process.env": "process.env"
    }),
    new Dotenv({
      systemvars: true,
      expand: true
    })
  ]
});
