import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SERVICES } from "@config/api-config";

const initialState = {
  addOnsData: { loading: false, success: "", data: [], error: "" },
  compleData: { loading: false, success: "", data: [], error: "" }
};


// SERVICE MANAGEMENT: ADD_ON, COMPLEMENTORY SERVICES

export const services = createSlice({
  name: REDUX_KEYS.SERVICES,
  initialState,

  extraReducers: (builder) => {
    builder.addCase(addServicesData.pending, (state) => {
      state.addOnData.loading = true;
      state.addOnData.error = "";
      state.addOnData.success = "";
      state.addOnData.data = [];
    });
    builder.addCase(addServicesData.fulfilled, (state, action) => {
      state.addOnData.loading = false;
      state.addOnData.success = "success";
      state.addOnData.data = action.payload;
      state.addOnData.error = "";
    });
    builder.addCase(addServicesData.rejected, (state, action) => {
      state.addOnData.loading = false;
      state.addOnData.success = { IsSuccess: true };
      state.addOnData.error = "";
      state.addOnData.data = [];
    });
    builder.addCase(compleServicesData.pending, (state) => {
      state.compleData.loading = true;
      state.compleData.error = "";
      state.compleData.success = "";
      state.compleData.data = [];
    });
    builder.addCase(compleServicesData.fulfilled, (state, action) => {
      state.compleData.loading = false;
      state.compleData.success = "success";
      state.compleData.data = action.payload;
      state.compleData.error = "";
    });
    builder.addCase(compleServicesData.rejected, (state, action) => {
      state.compleData.loading = false;
      state.compleData.success = { IsSuccess: true };
      state.compleData.error = "";
      state.compleData.data = [];
    });
  }
});


export const addServicesData = createAsyncThunk("addServicesData", (data) => {
  return apiCall({ url: SERVICES.addServices("addOns"), method: "POST", data }).then((response) => {
    return response;
  });
});


export const compleServicesData = createAsyncThunk("compleServicesData", (data) => {
  return apiCall({ url: SERVICES.compleServices("complementary"), method: "POST", data }).then((response) => {
    return response;
  });
});


export default services.reducer;
