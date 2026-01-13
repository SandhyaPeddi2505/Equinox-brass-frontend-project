import { EventType, PublicClientApplication } from "@azure/msal-browser";
import { first as _first } from "lodash";
export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me"
};

export const msalConfig = {
  auth: {
    clientId: process.env.MSAL_AUTH_CLIENT_ID,
    authority: process.env.MSAL_AUTH_AUTHORITY,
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

const getApiScope = () => {
  const env = process.env.NODE_ENV?.trim().toLowerCase() || "development";

  // Environment-specific scope paths
  const scopePaths = {
    production: "apigw_production_spa",
    development: "apigw_develop_spa",
    staging: "apigw_staging_spa"
  };

  const clientId = process.env.MSAL_AUTH_CLIENT_ID;

  if (!clientId) {
    console.warn(`MSAL_AUTH_CLIENT_ID environment variable not found for environment: ${env}`);
    return null;
  }

  // Get scope path for current environment, default to development
  const scopePath = scopePaths[env] || scopePaths.development;

  // Construct the API scope
  return `api://${clientId}/${scopePath}/access`;
};

const apiScope = getApiScope();
export const loginRequest = {
  scopes: apiScope ? ["User.Read", apiScope] : ["User.Read"]
};

export async function callMsGraph(accessToken) {
  const headers = new Headers();
  const bearer = `Bearer ${accessToken}`;
  headers.append("Authorization", bearer);
  const options = {
    method: "GET",
    headers
  };
  /* eslint-disable no-console */
  return fetch(graphConfig.graphMeEndpoint, options)
    .then((response) => response.json())
    .catch((error) => console.log(error));
}

// Get Graph token specifically for Graph API calls (with User.Read scope)
export const fetchGraphToken = async () => {
  if (instance) {
    const allAccounts = instance.getAllAccounts();
    const account = allAccounts[0] || {};
    const graphRequest = {
      scopes: ["User.Read"],
      account
    };
    return await instance
      .acquireTokenSilent(graphRequest)
      .then(async (response) => {
        return response.accessToken;
      })
      .catch(() => {
        return null;
      });
  }
  return null;
};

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
    clientId: process.env.MSAL_AUTH_CLIENT_ID,
    authority: process.env.MSAL_AUTH_AUTHORITY,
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

// Get API scope token for backend API calls
export const fetchAccessToken = async () => {
  if (instance) {
    const allAccounts = instance.getAllAccounts();
    const account = allAccounts[0] || {};
    const apiScope = getApiScope();

     if (!apiScope) {
       return null;
     }
    // Request only the API scope for backend calls
    const apiRequest = {
      scopes: [apiScope],
      account
    };
    return await instance
      .acquireTokenSilent(apiRequest)
      .then(async (response) => {
        return response.accessToken;
      })
      .catch(() => {
        return null;
      });
  }
  return null;
};
