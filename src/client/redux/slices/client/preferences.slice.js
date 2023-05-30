import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { CLIENT } from "@config/api-config";
import { ConstructionOutlined } from "@mui/icons-material";

const initialState = {
  getPreferences: { loading: false, error: "", success: "", data: [] },
  getPrefFormData: { loading: false, error: "", success: "", data: [] },
  addPreference: { loading: false, error: "", success: "", data: [] },
  editPreference: { loading: false, error: "", success: "", data: [] },
  deletePreference: { loading: false, error: "", success: "", data: [] }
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
  // return {
  //   status: "Success",
  //   count: 1,
  //   data: [
  //     {
  //       id: 1,
  //       serviceGroupName: "Bodywork",
  //       practitioners: [
  //         { id: 1, name: "Martin", gender: "male" },
  //         { id: 2, name: "Justin", gender: "male" },
  //         { id: 3, name: "Jane", gender: "female" },
  //         { id: 4, name: "Alexandra", gender: "female" },
  //         { id: 5, name: "Olivia", gender: "female" }
  //       ]
  //     },
  //     {
  //       id: 2,
  //       serviceGroupName: "Skincare",
  //       practitioners: [
  //         { id: 6, name: "Lois", gender: "male" },
  //         { id: 7, name: "Bryan", gender: "male" },
  //         { id: 8, name: "Vendy", gender: "female" }
  //       ]
  //     },
  //     {
  //       id: 3,
  //       serviceGroupName: "Specialities",
  //       practitioners: [
  //         { id: 9, name: "Christine", gender: "female" },
  //         { id: 10, name: "Xevier", gender: "male" },
  //         { id: 11, name: "Andy", gender: "male" }
  //       ]
  //     }
  //   ]
  // };
  console.log("this api")
  return apiCall({ url: CLIENT.groupwisePractitioners(), method: "GET", data }).then((re) => re);
});

export const getPreferences = createAsyncThunk("getPreferences", (data) => {
  return apiCall({ url: CLIENT.preferences(), method: "GET", data }).then((re) => re);
});

export const addPreference = createAsyncThunk("addPreference", (data) => {
  console.log({ url: CLIENT.addEditPreferences("add"), method: "POST", data });
  return apiCall({ url: CLIENT.addEditPreferences("add"), method: "POST", data }).then((re) => re);
});

export const editPreference = createAsyncThunk("editPreference", (data) => {
  return apiCall({ url: CLIENT.addEditPreferences("edit"), method: "POST", data }).then((re) => re);
});

export const deletePreference = createAsyncThunk("deletePreference", (data) => {
  console.log("🖖 ~ file: preferences.slice.js:168 ~ deletePreference ~ data:", data);
  return apiCall({ url: CLIENT.deletePreferences(data), method: "DELETE" }).then((re) => re);
});

export default preferences.reducer;
