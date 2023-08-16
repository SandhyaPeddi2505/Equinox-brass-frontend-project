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

// import fonts
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/inter";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

// import css
import "@assets/scss/_index.scss";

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
