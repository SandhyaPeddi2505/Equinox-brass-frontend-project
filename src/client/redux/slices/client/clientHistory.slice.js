import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { CLIENT_HISTORY as CLIENT_HISTORY1  } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  createData: []
};

// LOCATIONS REDUCER
export const clientHistorySlice = createSlice({
  name: REDUX_KEYS.CLIENT_HISTORY,
  initialState,
  extraReducers: (builder) => {
    builder.addCase(appointmentHistoryList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(appointmentHistoryList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(appointmentHistoryList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(purchaseHistoryList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(purchaseHistoryList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(purchaseHistoryList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const appointmentHistoryList = createAsyncThunk("appointmentHistoryList", (data) => {
  return apiCall({ url: CLIENT_HISTORY1.appointmentHistoryList(data), method: "GET", data }).then((response) => {
    console.log("Response", response);
    return response;
  });
});

export const purchaseHistoryList = createAsyncThunk("purchaseHistoryList", (data) => {
  return apiCall({ url: CLIENT_HISTORY1.purchaseHistoryList(data), method: "GET", data }).then((response) => {
    console.log("Response", response);
    return response;
  });
});


// export const { registerUser, clearRegisterUser } = clientHistorySlice.actions;

export default clientHistorySlice.reducer;
