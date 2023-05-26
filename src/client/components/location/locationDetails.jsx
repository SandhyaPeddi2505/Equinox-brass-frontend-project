export const msalConfig = {
    auth: {
      clientId: process.env.MSAL_AUTH_CLIENT_ID,
      authority: process.env.MSAL_AUTH_AUTHORITY,
      redirectUri: "/"
    },
    cache: {
      // cacheLocation: "localStorage", // This configures where your cache will be stored
      storeAuthStateInCookie: true // Set this to "true" if you are having issues on IE11 or Edge
    }
  };