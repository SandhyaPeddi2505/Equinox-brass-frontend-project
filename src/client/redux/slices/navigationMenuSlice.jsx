import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { NAVIGATIONS } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";
import { apiCall } from "@config/http-config";
import { getRoutes } from "../utility";
import { mockPermissionsData } from "@redux/mockData/permissions-mock";

const initialState = {
  loading: false,
  data: [],
  menus: {},
  routes: [],
  error: ""
};

// PERMISSIONS REDUCER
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
      state.menus = action.payload;
      state.routes = getRoutes(action.payload?.menu);
      state.error = "";
    });
    builder.addCase(fetchNavigationMenu.rejected, (state, action) => {
      state.loading = false;
      state.menus = {}; // LOADING MOCK DATA FOR NOW;
      state.routes = [];
      state.error = action.error.message;
    });
  }
});

export const fetchNavigationMenu = createAsyncThunk("navigations", (userId) => {
  return apiCall({ url: NAVIGATIONS.getNavigations(userId), method: "GET" }).then((response) => response);
});

export const getUserData = createAsyncThunk("userDetails", (userId) => {
  return apiCall({ url: NAVIGATIONS.getUserDetails(), method: "GET" }).then((response) => response);
  // return {
  //   messages: null,

  //   code: "Success 200 OK",

  //   givenName: "Pilates",

  //   surname: "tuser1est",

  //   userPrincipalName: "Pilates.tuser1est@equinox.com",

  //   businessPhones: [],

  //   jobTitle: "Pilates, Senior",

  //   companyName: "103-EQ - 92nd Street",

  //   employeeId: "70",

  //   mail: "Pilates.tuser1est@equinox.com",

  //   mobilePhone: null,

  //   officeLocation: "park Ave",

  //   preferredLanguage: null,

  //   id: "8e68dac8-2ed6-4ce4-917a-41cea45cfbaf",

  //   displayName: "Pilatestuser1est",

  //   adGroup: []
  // };
});

export default navigations.reducer;
