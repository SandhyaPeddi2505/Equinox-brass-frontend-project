import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { CLIENT } from "@config/api-config";

const initialState = {
  // addLocations: { loading: false, error: "", success: "", data: [] },
  // getPrefFormData: { loading: false, error: "", success: "", data: [] },
  // editPreference: { loading: false, error: "", success: "", data: [] },
  // deletePreference: { loading: false, error: "", success: "", data: [] }
  loading: false,
  error: "",
  success: "",
  data: []
};

// Client Preferences: CRUD
export const preferences = createSlice({
  name: REDUX_KEYS.CLIENT_PREFERENCE,
  initialState,

  extraReducers: (builder) => {
    builder.addCase(getPrefFormData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getPrefFormData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getPrefFormData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(getPreferences.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getPreferences.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getPreferences.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(editPreference.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(editPreference.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(editPreference.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(deletePreference.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deletePreference.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(deletePreference.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
  }
});

// NOTE: can remove this and use locations api directly later.
// GET: locations, groupwise practitioners
export const getPrefFormData = createAsyncThunk("getPrefFormData", (data) => {
  console.log("here called");
  return apiCall({ url: CLIENT.preferences(), method: "GET", data }).then((re) => re);
});

export const getPreferences = createAsyncThunk("getPreferences", (data) => {
  return apiCall({ url: CLIENT.preferences(), method: "GET", data }).then((re) => re);
});

export const editPreference = createAsyncThunk("editPreference", (data) => {
  return apiCall({ url: CLIENT.preferences(), method: "POST", data }).then((re) => re);
});

export const deletePreference = createAsyncThunk("deletePreference", (prefID) => {
  return apiCall({ url: CLIENT.preferences(prefID), method: "DELETE" }).then((re) => re);
});

export default preferences.reducer;
