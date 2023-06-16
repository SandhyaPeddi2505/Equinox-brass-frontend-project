import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { MASTER } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  locationList: []
};

// Master reducers
export const masterSlice = createSlice({
  name: REDUX_KEYS.MASTER,
  initialState,
  reducers: {
    getLocations: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUser: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
      state.locationList = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(masterList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(masterList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(masterList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(masterLocationList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.locationList = [];
    });
    builder.addCase(masterLocationList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.locationList = action.payload.data;
      state.error = "";
    });
    builder.addCase(masterLocationList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.locationList = [];
    });
    builder.addCase(masterLocationsById.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.locationList = [];
    });
    builder.addCase(masterLocationsById.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.locationList = action.payload.data;
      state.error = "";
    });
    builder.addCase(masterLocationsById.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.locationList = [];
    });
    builder.addCase(masterAllLocations.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.locationList = [];
    });
    builder.addCase(masterAllLocations.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.locationList = action.payload.data;
      state.error = "";
    });
    builder.addCase(masterAllLocations.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.locationList = [];
    });
  }
});

export const masterList = createAsyncThunk("masterList", (data) => {
  return apiCall({ url: MASTER.masterList(data), method: "GET", data }).then((response) => {
    return response;
  });
});
export const masterLocationList = createAsyncThunk("masterLocationList", (data) => {
  return apiCall({ url: MASTER.masterLocationList(), method: "GET", data }).then((response) => {
    return response;
  });
});

export const masterLocationsById = createAsyncThunk("masterLocationsById", (id) => {
  return apiCall({ url: MASTER.masterLocationsById(id), method: "GET" }).then((response) => {
    return response;
  });
});
export const masterAllLocations = createAsyncThunk("masterAllLocations", (data) => {
  return apiCall({ url: MASTER.masterAllLocations(), method: "GET", data }).then((response) => {
    return response;
  });
});

export const { registerUser, clearRegisterUser } = masterSlice.actions;

export default masterSlice.reducer;
