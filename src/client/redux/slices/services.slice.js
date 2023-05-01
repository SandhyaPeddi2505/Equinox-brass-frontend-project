import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SERVICES } from "@config/api-config";

const initialState = {
  addOnsData: { loading: false, success: "", data: [], error: "" }
};

// SERVICE MANAGEMENT: ADD_ON, COMPLEMENTORY SERVICES

export const services = createSlice({
  name: REDUX_KEYS.SERVICES,
  initialState,

  extraReducers: (builder) => {
    builder.addCase(addServicesData.pending, (state) => {
      state.addOnsData.loading = true;
      state.addOnsData.error = "";
      state.addOnsData.success = "";
      state.addOnsData.data = [];
    });
    builder.addCase(addServicesData.fulfilled, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = "success";
      state.addOnsData.data = action.payload;
      state.addOnsData.error = "";
    });
    builder.addCase(addServicesData.rejected, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = { IsSuccess: true };
      state.addOnsData.error = "";
      state.addOnsData.data = [];
    });
  }
});


export const addServicesData = createAsyncThunk("addServicesData", (data) => {
  return apiCall({ url: SERVICES.addServices("addOns"), method: "POST", data }).then((response) => {
    return response;
  });
});

// export const { registerUser, clearRegisterUser } = userRolesData.actions;

export default services.reducer;
