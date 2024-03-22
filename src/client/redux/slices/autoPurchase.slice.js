import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { AUTO_PURCHASE } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: {}
};

// REGISTER MEMBER REDUCER
export const autoPurchase = createSlice({
  name: REDUX_KEYS.AUTO_PURCHASE,
  initialState,
  reducers: {
    registerUser: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUser: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.user = {};
    }
  },
  extraReducers: (builder) => {
    builder.addCase(updateAutoPurhase.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
      state.data = {};
    });
    builder.addCase(updateAutoPurhase.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.error = "";
      state.data = action.payload;
    });
    builder.addCase(updateAutoPurhase.rejected, (state, action) => {
      state.loading = false;
      state.success = false; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = {};
    });
  }
});

export const updateAutoPurhase = createAsyncThunk("updateAutoPurhase", (payload) => {
  const payloadBody = {
    isPaused: payload?.isPaused,
    pausedBy: payload?.pausedBy,
  }
  return apiCall({ url: `${AUTO_PURCHASE.pausePullJob(payload?.eventInstanceId)}`, method: "PUT", data: payloadBody}).then((response) => response);
});


export const { registerUser, clearRegisterUser } = autoPurchase.actions;

export default autoPurchase.reducer;
