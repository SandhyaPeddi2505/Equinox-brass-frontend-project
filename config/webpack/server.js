const path = require("path");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  mode: "production",
  target: "node",
  entry: {
    server: path.resolve(__dirname, "../../src/server/")
  },
  output: {
    path: path.resolve(__dirname, "../../dist"),
    filename: "[name].js",
    publicPath: process.env.APP_HOST
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        use: ["babel-loader", "source-map-loader"],
        exclude: /node_modules/,
        enforce: "pre"
      }
    ]
  },
  plugins: [
    new CleanWebpackPlugin({
      cleanOnceBeforeBuildPatterns: ["server.js"]
    })
  ],
  resolve: {
    extensions: ["*", ".js", ".jsx"],
    alias: {
      Server: "./src/server/index.js"
    }
  }
};
