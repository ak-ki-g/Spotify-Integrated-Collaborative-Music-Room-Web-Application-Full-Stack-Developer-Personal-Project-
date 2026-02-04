// const path = require("path");

// module.exports = {
//   entry: "./src/index.js",

//   output: {
//     path: path.resolve(__dirname, "static/frontend"),
//     filename: "main.js",
//   },

//   mode: "development",

//   module: {
//     rules: [
//       {
//         test: /\.(js|jsx)$/,
//         exclude: /node_modules/,
//         use: {
//           loader: "babel-loader",
//           options: {
//             presets: [
//               "@babel/preset-env",
//               "@babel/preset-react",
//             ],
//             sourceType: "module", // 👈 🔥 THIS LINE FIXES YOUR ERROR
//           },
//         },
//       },
//     ],
//   },

//   resolve: {
//     extensions: [".js", ".jsx"],
//   },

//   watch: true,
// };
const path = require("path");

module.exports = {
  entry: "./src/index.js",

  output: {
    path: path.resolve(__dirname, "static/frontend"),
    filename: "main.js",
  },

  mode: "development",

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        type: "javascript/auto", // 🔥 MOST IMPORTANT LINE
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              ["@babel/preset-env", { modules: false }],
              "@babel/preset-react",
            ],
          },
        },
      },
    ],
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },

  watch: true,
};
