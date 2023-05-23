import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { PERMISSIONS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  createData: []
};

// REGISTER MEMBER REDUCER
export const userPermission = createSlice({
  name: REDUX_KEYS.USER_PERMISSIONS,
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
    builder.addCase(getUserPermissions.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getUserPermissions.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getUserPermissions.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const getUserPermissions = createAsyncThunk("userPermissions", (data) => {
  return apiCall({ url: PERMISSIONS.getPermissionsData(), method: "GET", data }).then((response) => {
    response.access = response.access.map(({ accessId: key, accessName: value, ...rest }) => ({
      key,
      value,
      ...rest
    }));
    return response.access;
  });
});

export const { registerUser, clearRegisterUser } = userPermission.actions;

export default userPermission.reducer;
