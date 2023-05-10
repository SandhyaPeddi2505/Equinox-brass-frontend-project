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
export const clientDetails = createSlice({
  name: REDUX_KEYS.CLIENT_DETAILS,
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
    builder.addCase(getClientDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
      state.data = {};
    });
    builder.addCase(getClientDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.error = "";
      state.data = action.payload;
    });
    builder.addCase(getClientDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = false; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = {};
    });
  }
});

export const getClientDetails = createAsyncThunk("getClientDetails", (data) => {
  return apiCall({ url: CLIENT.getClientsData(), method: "GET", data }).then((response) => response);
});

export const { registerUser, clearRegisterUser } = clientDetails.actions;

export default clientDetails.reducer;
