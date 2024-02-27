import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { NAVIGATIONS } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";
import { apiCall } from "@config/http-config";
import { getRoutes, sortMenus } from "../utility";
import { mockPermissionsData } from "@redux/mockData/permissions-mock";
import { cloneDeep } from "lodash";
import axios from "axios";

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
    builder.addCase(getUserDataMSALBypass.pending, (state) => {
      state.loading = true;
      state.data = [];
      state.error = "";
    });
    builder.addCase(getUserDataMSALBypass.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getUserDataMSALBypass.rejected, (state, action) => {
      state.loading = false;
      state.data = {}; // LOADING MOCK DATA FOR NOW;
      state.error = action.error.message;
    });
  }
});

export const fetchNavigationMenu = createAsyncThunk("navigations", (userId) => {
  return apiCall({ url: NAVIGATIONS.getNavigations(userId), method: "GET" }).then((response) => response);
});

export const getUserData = createAsyncThunk("userDetails", (userId) => {
  return apiCall({ url: NAVIGATIONS.getUserDetails(userId), method: "GET" }).then((response) => {
    const updatedUserData = cloneDeep(response);
    updatedUserData.userId = parseInt(updatedUserData.userId, 10);
    return updatedUserData;
  });
});

export const getUserDataMSALBypass = createAsyncThunk("getUserDataMSALBypass", (data) => {
  const defaultOptions = {
    headers: {
      authorizationToken: data.token,
      "Content-Type": "application/json"
    }
  };
  return axios
      .get(NAVIGATIONS.getUserDetails(data.username), { ...defaultOptions })
      .then((response) => {
        const updatedUserData = cloneDeep(response);
        updatedUserData.userId = parseInt(updatedUserData.userId, 10);
        return updatedUserData;
      })
      .catch((err) => {return err;});
});

export default navigations.reducer;
