import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { APPOINTMENTS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

export const appointmentSlice = createSlice({
  name: REDUX_KEYS.APPOINTMENT,
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getPractitionersAvailabilities.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getPractitionersAvailabilities.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getPractitionersAvailabilities.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createAppointment.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createAppointment.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(createAppointment.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(fetchServicesByLocationId.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(fetchServicesByLocationId.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(fetchServicesByLocationId.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const getPractitionersAvailabilities = createAsyncThunk("practitionerTimeslotDetails", (data) => {
  return apiCall({ url: APPOINTMENTS.getPractitionerTImeslots(), method: "POST", data }).then((response) => response);
});

export const createAppointment = createAsyncThunk("createAppointment", (data) => {
  return apiCall({ url: APPOINTMENTS.createAppointment(), method: "POST", data }).then((response) => response);
});
export const updateAppointment = createAsyncThunk("createAppointment", (data) => {
  return apiCall({ url: APPOINTMENTS.createAppointment(), method: "PUT", data }).then((response) => response);
});
export const fetchAddonsByServices = createAsyncThunk("fetchAddonsByServices", (data) => {
  return apiCall({ url: APPOINTMENTS.fetchAddonsByServices(data), method: "POST", data }).then((response) => response);
});
export const fetchServicesByLocationId = createAsyncThunk("fetchAddonsByServices", (locationId) => {
  return apiCall({ url: APPOINTMENTS.fetchServicesByLocation(locationId), method: "GET" }).then((response) => response);
});
export default appointmentSlice.reducer;
