import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { CLIENT } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: {}
};

// REGISTER MEMBER REDUCER
export const refreshClientDetails = createSlice({
  name: REDUX_KEYS.CLIENT_DETAILS,
  initialState,
  reducers: {
    registerUser: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUser: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false };
      state.error = ""; // action.error.message;
      state.user = {};
    }
  },
  extraReducers: (builder) => {
    builder.addCase(refreshClientInfo.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
      state.data = {};
    });
    builder.addCase(refreshClientInfo.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.error = "";
      state.data = action.payload;
    });
    builder.addCase(refreshClientInfo.rejected, (state, action) => {
      state.loading = false;
      state.success = false;
      state.error = ""; // action.error.message;
      state.data = {};
    });
  }
});

export const refreshClientInfo = createAsyncThunk("refreshClientInfo", (data) => {
  return apiCall({ url: `${CLIENT.refreshClient()}`, method: "PUT", data }).then((response) => response);
});

export default refreshClientDetails.reducer;
