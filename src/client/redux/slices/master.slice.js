import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { MASTER } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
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
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(masterList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const masterList = createAsyncThunk("masterList", (data) => {
  return apiCall({ url: MASTER.masterList(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const { registerUser, clearRegisterUser } = masterSlice.actions;

export default masterSlice.reducer;
