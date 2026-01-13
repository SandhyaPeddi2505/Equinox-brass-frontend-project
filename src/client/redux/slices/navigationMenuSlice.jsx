import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { NAVIGATIONS } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";
import { apiCall } from "@config/http-config";
import { getRoutes, sortMenus } from "../utility";
import { cloneDeep } from "lodash";
import { fetchGraphToken, callMsGraph } from "@config/msal-auth";

const initialState = {
  loading: false,
  data: [],
  menus: {},
  routes: [],
  error: ""
};

export const navigations = createSlice({
  name: REDUX_KEYS.NAVIGATIONS,
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getUserData.pending, (state) => {
      state.loading = true;
      state.data = [];
      state.error = "";
    });
    builder.addCase(getUserData.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getUserData.rejected, (state, action) => {
      state.loading = false;
      state.data = {}; // LOADING MOCK DATA FOR NOW;
      state.error = action.error.message;
    });
    builder.addCase(fetchNavigationMenu.pending, (state) => {
      state.loading = true;
      state.menus = [];
      state.routes = [];
      state.error = "";
    });
    builder.addCase(fetchNavigationMenu.fulfilled, (state, action) => {
      state.loading = false;
      state.menus = sortMenus(action.payload);
      state.routes = getRoutes(action.payload?.menu);
      state.error = "";
    });
    builder.addCase(fetchNavigationMenu.rejected, (state, action) => {
      state.loading = false;
      state.menus = {}; // LOADING MOCK DATA FOR NOW;
      state.routes = [];
      state.error = action.error.message;
    });
    builder.addCase(getUserDataMSAL.pending, (state) => {
      state.loading = true;
      state.data = [];
      state.error = "";
    });
    builder.addCase(getUserDataMSAL.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getUserDataMSAL.rejected, (state, action) => {
      state.loading = false;
      state.data = {}; // LOADING MOCK DATA FOR NOW;
      state.error = action.error.message;
    });
  }
});

export const fetchNavigationMenu = createAsyncThunk("navigations", (userId) => {
  return apiCall({ url: NAVIGATIONS.getNavigations(userId), method: "GET" }).then((response) => response);
});

// Helper function to create error response format
const createErrorResponse = (status, message) => {
  return {
    response: {
      status,
      data: {
        messages: [{
          friendlyMessage: message
        }]
      }
    }
  };
};

export const getUserData = createAsyncThunk("userDetails", async () => {
  // Get Graph token for calling Microsoft Graph API
  const graphToken = await fetchGraphToken();
  
  if (!graphToken) {
    throw new Error("Failed to get Graph access token");
  }
  
  // Call Microsoft Graph API to get user details
  const userDetails = await callMsGraph(graphToken);
  
  if (!userDetails) {
    throw new Error("Failed to fetch user details from Graph API");
  }
  
  // Map Graph API response to expected format
  const updatedUserData = cloneDeep(userDetails);
  // Map Graph API fields to app format
  updatedUserData.mail = userDetails.mail || userDetails.userPrincipalName;
  updatedUserData.username = userDetails.mail || userDetails.userPrincipalName;
  updatedUserData.displayName = userDetails.displayName;
  updatedUserData.givenName = userDetails.givenName;
  updatedUserData.familyName = userDetails.surname;
  updatedUserData.userId = userDetails.id || null;
  
  return updatedUserData;
});

export const getUserDataMSAL = createAsyncThunk("getUserDataMSAL", async (data) => {
  try {
    // Try to get Graph token - use provided token if it's a Graph token, otherwise fetch one
    let graphToken = data.token;
    
    // If the provided token doesn't work or isn't a Graph token, fetch a new Graph token
    if (!graphToken) {
      graphToken = await fetchGraphToken();
    }
    
    if (!graphToken) {
      return createErrorResponse(401, "Failed to get Graph access token");
    }
    
    // Call Microsoft Graph API to get user details
    const userDetails = await callMsGraph(graphToken);
    
    if (!userDetails) {
      return createErrorResponse(401, "Failed to fetch user details from Graph API");
    }
    
    // Map Graph API response to expected format
    const updatedUserData = cloneDeep(userDetails);
    // Map Graph API fields to app format
    updatedUserData.mail = userDetails.mail || userDetails.userPrincipalName;
    updatedUserData.username = userDetails.mail || userDetails.userPrincipalName;
    updatedUserData.displayName = userDetails.displayName;
    updatedUserData.givenName = userDetails.givenName;
    updatedUserData.familyName = userDetails.surname;
    updatedUserData.userId = userDetails.id || null;
    
    // Return in the format expected by the calling code
    return {
      status: 200,
      data: updatedUserData
    };
  } catch (error) {
    return createErrorResponse(401, error.message || "Failed to fetch user details from Graph API");
  }
});

export default navigations.reducer;
