import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SERVICE_PACKAGE } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  createData: []
};

// REGISTER MEMBER REDUCER
export const servicePackgeDetails = createSlice({
  name: REDUX_KEYS.SERVICE_PACKAGE,
  initialState,
  reducers: {
    registerUser: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUser: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false };
      state.error = "";
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getServicePackageGroups.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getServicePackageGroups.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getServicePackageGroups.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
  }
});

export const getServicePackageGroups = createAsyncThunk("getServicePackages", (data) => {
  return apiCall({ url: SERVICE_PACKAGE.getServicePackage(data), method: "GET", data }).then((response) => {
    return response;
  });
});
export const getServicePackagesByLocationAndClientIds = createAsyncThunk("getServicePackages", (data) => {
  return apiCall({ url: SERVICE_PACKAGE.getServicePackagesByLocationAndClientIds(data), method: "GET", data }).then(
    (response) => {
      return response;
    }
  );
});

export const { registerUser, clearRegisterUser } = servicePackgeDetails.actions;

export default servicePackgeDetails.reducer;
