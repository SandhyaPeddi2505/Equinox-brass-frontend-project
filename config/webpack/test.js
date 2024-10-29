const { merge } = require("webpack-merge");
const Dotenv = require("dotenv-webpack");
const path = require("path");

const commonConfig = require("./common");

module.exports = merge(commonConfig, {
  devtool: "inline-source-map",
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        include: path.resolve(__dirname, "../../cypress"),
        exclude: /(node_modules|bower_components|dist|build)/,
        use: ["babel-loader"],
        enforce: "pre"
      }
    ]
  },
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
    new Dotenv({
      systemvars: true,
      expand: true
    })
  ]
});
