import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { UPDATE_REGISTER_MEMBER } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  user: {}
};

// REGISTER MEMBER REDUCER
export const registerMember = createSlice({
  name: REDUX_KEYS.REGISTER_MEMBER,
  initialState,
  reducers: {
    registerUser: (state, { payload }) => {
      state.user = { ...payload.data };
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
    builder.addCase(updateRegisterMember.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
    });
    builder.addCase(updateRegisterMember.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload;
      state.error = "";
    });
    builder.addCase(updateRegisterMember.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
    });
  }
});

export const updateRegisterMember = createAsyncThunk("registerMember/updateRegisterMember", (data) => {
  return apiCall({ url: UPDATE_REGISTER_MEMBER(), method: "PUT", data }).then((response) => response);
});

export const { registerUser, clearRegisterUser } = registerMember.actions;

export default registerMember.reducer;
