import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { CLIENT } from "@config/api-config";

const initialState = {
  // addLocations: { loading: false, error: "", success: "", data: [] },
  getPreferences: { loading: false, error: "", success: "", data: [] },
  getPrefFormData: { loading: false, error: "", success: "", data: [] },
  addPreference: { loading: false, error: "", success: "", data: [] },
  editPreference: { loading: false, error: "", success: "", data: [] },
  deletePreference: { loading: false, error: "", success: "", data: [] }
  // loading: false,
  // error: "",
  // success: "",
  // data: []
};

// Client Preferences: CRUD
export const preferences = createSlice({
  name: REDUX_KEYS.CLIENT_PREFERENCE,
  initialState,

  extraReducers: (builder) => {
    builder.addCase(getPrefFormData.pending, (state) => {
      state.getPrefFormData.loading = true;
      state.getPrefFormData.error = "";
      state.getPrefFormData.success = "";
      state.getPrefFormData.data = [];
    });
    builder.addCase(getPrefFormData.fulfilled, (state, action) => {
      state.getPrefFormData.loading = false;
      state.getPrefFormData.success = "success";
      state.getPrefFormData.data = action.payload;
      state.getPrefFormData.error = "";
    });
    builder.addCase(getPrefFormData.rejected, (state, action) => {
      state.getPrefFormData.loading = false;
      state.getPrefFormData.success = { IsSuccess: true };
      state.getPrefFormData.error = "";
      state.getPrefFormData.data = [];
    });
    builder.addCase(getPreferences.pending, (state) => {
      state.getPreferences.loading = true;
      state.getPreferences.error = "";
      state.getPreferences.success = "";
      state.getPreferences.data = [];
    });
    builder.addCase(getPreferences.fulfilled, (state, action) => {
      state.getPreferences.loading = false;
      state.getPreferences.success = "success";
      state.getPreferences.data = action.payload;
      state.getPreferences.error = "";
    });
    builder.addCase(getPreferences.rejected, (state, action) => {
      state.getPreferences.loading = false;
      state.getPreferences.success = { IsSuccess: true };
      state.getPreferences.error = "";
      state.getPreferences.data = [];
    });
    builder.addCase(addPreference.fulfilled, (state, action) => {
      state.addPreference.loading = false;
      state.addPreference.success = "success";
      state.addPreference.data = action.payload;
      state.addPreference.error = "";
    });
    builder.addCase(addPreference.rejected, (state, action) => {
      state.addPreference.loading = false;
      state.addPreference.success = { IsSuccess: true };
      state.addPreference.error = "";
      state.addPreference.data = [];
    });
    builder.addCase(addPreference.pending, (state) => {
      state.addPreference.loading = true;
      state.addPreference.error = "";
      state.addPreference.success = "";
      state.addPreference.data = [];
    });
    builder.addCase(editPreference.pending, (state) => {
      state.editPreference.loading = true;
      state.editPreference.error = "";
      state.editPreference.success = "";
      state.editPreference.data = [];
    });
    builder.addCase(editPreference.fulfilled, (state, action) => {
      state.editPreference.loading = false;
      state.editPreference.success = "success";
      state.editPreference.data = action.payload;
      state.editPreference.error = "";
    });
    builder.addCase(editPreference.rejected, (state, action) => {
      state.editPreference.loading = false;
      state.editPreference.success = { IsSuccess: true };
      state.editPreference.error = "";
      state.editPreference.data = [];
    });
    builder.addCase(deletePreference.pending, (state) => {
      state.deletePreference.loading = true;
      state.deletePreference.error = "";
      state.deletePreference.success = "";
      state.deletePreference.data = [];
    });
    builder.addCase(deletePreference.fulfilled, (state, action) => {
      state.deletePreference.loading = false;
      state.deletePreference.success = "success";
      state.deletePreference.data = action.payload;
      state.deletePreference.error = "";
    });
    builder.addCase(deletePreference.rejected, (state, action) => {
      state.deletePreference.loading = false;
      state.deletePreference.success = { IsSuccess: true };
      state.deletePreference.error = "";
      state.deletePreference.data = [];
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

export const addPreference = createAsyncThunk("addPreference", (data) => {
  console.log(CLIENT.addPreferences());
  return apiCall({ url: CLIENT.addPreferences(), method: "POST", data }).then((re) => re);
});

export const editPreference = createAsyncThunk("editPreference", (data) => {
  return apiCall({ url: CLIENT.preferences(), method: "POST", data }).then((re) => re);
});

export const deletePreference = createAsyncThunk("deletePreference", (prefID) => {
  return apiCall({ url: CLIENT.preferences(prefID), method: "DELETE" }).then((re) => re);
});

export default preferences.reducer;
