// import packages
import React from "react";
import ReactDOM from "react-dom/client";
import { MsalProvider } from "@azure/msal-react";
import { instance } from "@config/msal-auth";
import { Provider as ReduxProvider } from "react-redux";
import { isLocalhost } from "@utils/common.js";

// import redux store
import store from "@redux/store";

// import components
import App from "./app";

// import css
import "@assets/scss/index.scss";

import { init as initApm } from "@elastic/apm-rum";

console.log("process.env.ELASTIC_LOG_SECRET ", process.env.ELASTIC_LOG_SECRET);
console.log("process.env.ELASTIC_LOG_URL ", process.env.ELASTIC_LOG_URL);

if (!isLocalhost()) {
  initApm({
    serviceName: "brass-frontend",
    secretToken: process.env.ELASTIC_LOG_SECRET,
    serverUrl: process.env.ELASTIC_LOG_URL,
    environment: process.env.NODE_ENV // need to pass the environment
  });
}

const root = ReactDOM.createRoot(document.getElementById("app-root"));
root.render(
  <React.StrictMode>
    <MsalProvider instance={instance}>
      <ReduxProvider store={store}>
        <App />
      </ReduxProvider>
    </MsalProvider>
  </React.StrictMode>
);
