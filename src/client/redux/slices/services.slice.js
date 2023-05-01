import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SERVICES } from "@config/api-config";

const initialState = {
  addOnsData: { loading: false, success: "", data: [], error: "" }
};

// REGISTER MEMBER REDUCER
export const userRolesData = createSlice({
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
  }
});

export const addServicesData = createAsyncThunk("addServicesData", (data) => {
  return apiCall({ url: SERVICES.addServices("addOns"), method: "POST", data }).then((response) => {
    return response;
  });
});

// export const { registerUser, clearRegisterUser } = userRolesData.actions;

export default userRolesData.reducer;
