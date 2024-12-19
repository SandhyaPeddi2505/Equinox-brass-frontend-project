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
  serviceName: process.env.ELASTIC_APM_SERVICE_NAME,
  serverUrl: process.env.ELASTIC_APM_SERVER_URL,
  environment: process.env.ELASTIC_APM_ENVIRONMENT,
  serviceVersion: process.env.ELASTIC_APM_SERVICE_VERSION
});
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
