const webpack = require("webpack");
const { merge } = require("webpack-merge");
const Dotenv = require("dotenv-webpack");

const commonConfig = require("./common");

module.exports = merge(commonConfig, {
  devServer: {
    hot: true,
    open: {
      app: {
        name: "chrome"
      }
    },
    client: {
      overlay: {
        warnings: true,
        errors: true
      }
    },
    historyApiFallback: true,
    port: "8080",
    https: false,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
      "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization, authorizationtoken"
    }
  },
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
