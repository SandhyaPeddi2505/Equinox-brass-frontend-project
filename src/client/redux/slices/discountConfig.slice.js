import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { DISCOUNT_CONFIG } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

// REGISTER MEMBER REDUCER
export const DiscountConfig = createSlice({
  name: REDUX_KEYS.DISCOUNT_CONFIG,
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
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getLinkTypes.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getLinkTypes.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getLinkTypes.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    //get max use
    builder.addCase(getMaxUse.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getMaxUse.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getMaxUse.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    //generateDiscountLink
    builder.addCase(generateDiscountLink.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(generateDiscountLink.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(generateDiscountLink.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const generateDiscountLink = createAsyncThunk("generateDiscountLink", (data) => {
  return apiCall({ url: DISCOUNT_CONFIG.generateDiscountLink(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const getLinkTypes = createAsyncThunk("getLinkTypes", () => {
  return apiCall({ url: DISCOUNT_CONFIG.getLinkTypes(), method: "GET"}).then((response) => response);
});

export const getMaxUse = createAsyncThunk("getMaxUse", () => {
  return apiCall({ url: DISCOUNT_CONFIG.getMaxUse(), method: "GET"}).then((response) => response);
});

export const { registerUser, clearRegisterUser } = DiscountConfig.actions;

export default DiscountConfig.reducer;
