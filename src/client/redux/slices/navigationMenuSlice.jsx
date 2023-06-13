import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { FETCH_USER_PERMISSIONS } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { mockPermissionsData } from "@redux/mockData/permissions-mock";

const initialState = {
  loading: false,
  data: [],
  menus: {},
  error: ""
};

// PERMISSIONS REDUCER
export const navigations = createSlice({
  name: "navigationMenus",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getUserData.pending, (state) => {
      state.loading = true;
      state.data = [];
      state.error = "";
    });
    builder.addCase(getUserData.fulfilled, (state, action) => {
      console.log(action);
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
      state.error = "";
    });
    builder.addCase(fetchNavigationMenu.fulfilled, (state, action) => {
      console.log(action);
      state.loading = false;
      state.menus = action.payload;
      state.error = "";
    });
    builder.addCase(fetchNavigationMenu.rejected, (state, action) => {
      state.loading = false;
      state.menus = {}; // LOADING MOCK DATA FOR NOW;
      state.error = action.error.message;
    });
  }
});

// GET USER PERMISSIONS BASED ON USER ID
export const fetchNavigationMenu = createAsyncThunk("navigations", (userId) => {
  // return apiCall({ url: FETCH_USER_PERMISSIONS(userId), method: "GET" }).then((response) => response);
  return {
    data: [
      {
        menu: [
          {
            id: 1,
            name: "Dashboard",
            route: "/home",
            hasPermission: true,
            submenu: []
          },
          {
            id: 2,
            name: "Scheduler",
            route: "/home",
            hasPermission: true,
            submenu: []
          },
          {
            id: 3,
            name: "Services",
            route: "/home",
            hasPermission: true,
            submenu: []
          },
          {
            id: 4,
            name: "Admin",
            route: "/home",
            hasPermission: true,
            submenu: [
              {
                id: 1,
                name: "Users",
                route: "/users",
                hasPermission: true
              },
              {
                id: 2,
                name: "Roles",
                route: "/roles/main",
                hasPermission: true
              },
              {
                id: 7,
                name: "Locations",
                route: "/locations",
                hasPermission: true
              },
              {
                id: 8,
                name: "Clients",
                route: "/clients",
                hasPermission: true
              },
              {
                id: 9,
                name: "Inventory",
                route: "/home",
                hasPermission: true
              },
              {
                id: 10,
                name: "Practitioner",
                route: "/practitioner",
                hasPermission: true
              }
            ]
          }
        ]
      }
    ]
  };
});

export const getUserData = createAsyncThunk("userDetails", (userId) => {
  // return apiCall({ url: FETCH_USER_PERMISSIONS(userId), method: "GET" }).then((response) => response);
  return {
    messages: null,

    code: "Success 200 OK",

    givenName: "Pilates",

    surname: "tuser1est",

    userPrincipalName: "Pilates.tuser1est@equinox.com",

    businessPhones: [],

    jobTitle: "Pilates, Senior",

    companyName: "103-EQ - 92nd Street",

    employeeId: "111111",

    mail: "Pilates.tuser1est@equinox.com",

    mobilePhone: null,

    officeLocation: "park Ave",

    preferredLanguage: null,

    id: "8e68dac8-2ed6-4ce4-917a-41cea45cfbaf",

    displayName: "Pilatestuser1est",

    adGroup: []
  };
});

export default navigations.reducer;
