import { EventType, PublicClientApplication } from "@azure/msal-browser";
import { first as _first } from "lodash";
export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me"
};

export const msalConfig = {
  auth: {
    clientId: process.env.REACT_APP_MSAL_AUTH_CLIENT_ID,
    authority: process.env.REACT_APP_MSAL_AUTH_AUTHORITY,
    redirectUri: "/"
  },
  cache: {
    cacheLocation: "localStorage", // This configures where your cache will be stored
    storeAuthStateInCookie: true // Set this to "true" if you are having issues on IE11 or Edge
  }
};

export const instance = new PublicClientApplication(msalConfig);

if (!instance.getActiveAccount() && instance.getAllAccounts().length > 0) {
  // Account selection logic is app dependent. Adjust as needed for different use cases.
  instance.setActiveAccount(instance.getAllAccounts()[0]);
}

instance.addEventCallback((event) => {
  if (event.eventType === EventType.LOGIN_SUCCESS && event.payload.account) {
    const account = event.payload.account;
    instance.setActiveAccount(account);
  }
});

export const loginRequest = {
  scopes: ["User.Read"]
};

export async function callMsGraph(accessToken) {
  const headers = new Headers();
  const bearer = `Bearer ${accessToken}`;
  headers.append("authorizationtoken", bearer);
  const options = {
    method: "GET",
    headers
  };
  /* eslint-disable no-console */
  return fetch(graphConfig.graphMeEndpoint, options)
    .then((response) => response.json())
    .catch((error) => console.log(error));
}

export const triggerLogin = () => {
  if (instance) {
    /* eslint-disable no-console */
    instance.loginRedirect(loginRequest).catch((e) => {
      console.log(e);
    });
  }
};

export const triggerLogout = () => {
  const logoutRequest = {
    clientId: process.env.REACT_APP_MSAL_AUTH_CLIENT_ID,
    authority: process.env.REACT_APP_MSAL_AUTH_AUTHORITY,
    postLogoutRedirectUri: "/"
  };
  instance.logoutRedirect(logoutRequest);
  localStorage.clear();
  window.location.reload();
};

export const getCachedUser = () => {
  if (instance) {
    const allAccounts = instance.getAllAccounts();
    const bypassUser = JSON.parse(localStorage.getItem("bypassUser"));
    if (allAccounts.length > 0) {
      return _first(allAccounts);
    } else if (bypassUser) {
      bypassUser.username = bypassUser?.mail?.toLowerCase();
      return bypassUser;
    }
    return null;
  }
  return null;
};

export const fetchAccessToken = async () => {
  if (instance) {
    const allAccounts = instance.getAllAccounts();
    const account = allAccounts[0] || {};
    return await instance
      .acquireTokenSilent({ ...loginRequest, account })
      .then(async (response) => {
        return response.accessToken;
      })
      .catch(() => {
        return null;
      });
  }
  return null;
};
