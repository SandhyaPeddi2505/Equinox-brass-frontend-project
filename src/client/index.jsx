// import packages
import React from "react";
import ReactDOM from "react-dom/client";
import { MsalProvider } from "@azure/msal-react";
import { instance } from "@config/msal-auth";
import { Provider as ReduxProvider } from "react-redux";

// import redux store
import store from "@redux/store";

// import components
import App from "./app";

// import css
import "@assets/scss/index.scss";

import { init as initApm } from "@elastic/apm-rum";

initApm({
  serviceName: "brass-frontend",
  secretToken: process.env.ELASTIC_LOG_SECRET,
  serverUrl: process.env.ELASTIC_LOG_URL,
  environment: process.env.NODE_ENV // need to pass the environment
});
const root = ReactDOM.createRoot(document.getElementById("app-root"));
console.log(process.env.REACT_APP_MSAL_AUTH_CLIENT_ID, "REACT_APP_MSAL_AUTH_CLIENT_ID");
console.log(process.env.REACT_APP_MSAL_AUTH_TENANT_ID, "REACT_APP_MSAL_AUTH_TENANT_ID");
console.log(process.env.GIT_BRANCH, "git branch");
root.render(
  <React.StrictMode>
    <MsalProvider instance={instance}>
      <ReduxProvider store={store}>
        <App />
      </ReduxProvider>
    </MsalProvider>
  </React.StrictMode>
);
