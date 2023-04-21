import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { LOCATIONS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

export const locationsSlice = createSlice({
  name: REDUX_KEYS.LOCATIONS,
  initialState,
  reducers: {
    getLocations: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    }
  },
  extraReducers: (builder) => {
    builder.addCase(locationsList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(locationsList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(locationsList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const locationsList = createAsyncThunk("getLocations", (data) => {
  return apiCall({ url: LOCATIONS.getLocations(), method: "GET", data }).then((response) => response);
});


export const { getLocations } = locationsSlice.actions;

export default locationsSlice.reducer;
