import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { TECHNICIANS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  technicianData: [],
  updateTechnicianData: []
};

export const technicians = createSlice({
  name: REDUX_KEYS.TECHNICIANS,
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
    builder.addCase(getAllTechnicians.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getAllTechnicians.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getAllTechnicians.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(updateServices.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateServices.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(updateServices.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(getTechnicianDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.technicianData = [];
    });
    builder.addCase(getTechnicianDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.technicianData = action.payload;
      state.error = "";
    });
    builder.addCase(getTechnicianDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.technicianData = [];
    });
    builder.addCase(updateTechnicianDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.updateTechnicianData = [];
    });
    builder.addCase(updateTechnicianDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.updateTechnicianData = action.payload;
      state.error = "";
    });
    builder.addCase(updateTechnicianDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.updateTechnicianData = [];
    });
    builder.addCase(updateTechnicianDetailsData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateTechnicianDetailsData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(updateTechnicianDetailsData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(getPractitionerByServiceId.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.technicianData = [];
    });
    builder.addCase(getPractitionerByServiceId.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.technicianData = action.payload;
      state.error = "";
    });
    builder.addCase(getPractitionerByServiceId.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.technicianData = [];
    });
  }
});

export const getAllTechnicians = createAsyncThunk("getAllTechnicians", (data) => {
  return apiCall({ url: TECHNICIANS.getTechniciansData(), method: "GET", data }).then((response) => response);
});

export const getTechnicianDetails = createAsyncThunk("getTechnicianDetails", (id) => {
  return apiCall({ url: `${TECHNICIANS.getTechniciansDetails(id)}`, method: "GET" }).then((response) => response);
});

export const updateTechnicianDetails = createAsyncThunk("updateTechnicianDetails", (data) => {
  const id = data.employeeId;
  return apiCall({ url: `${TECHNICIANS.updateTechnicianDetailsServices(id)}`, method: "PUT", data }).then(
    (response) => response
  );
});

export const updateTechnicianDetailsData = createAsyncThunk("updateTechnicianDetailsData", (data) => {
  const id = data.employeeId;
  return apiCall({ url: `${TECHNICIANS.updateTechnicianData(id)}`, method: "PUT", data }).then((response) => response);
});

export const updateServices = createAsyncThunk("updateServices", (data) => {
  return apiCall({ url: `${TECHNICIANS.getSelectedServices()}`, method: "PUT", data }).then((response) => response);
});

export const getPractitionerByServiceId = createAsyncThunk("getPractitionerByServiceId", (data) => {
  return apiCall({ url: `${TECHNICIANS.getPractitionerByServiceId(data)}`, method: "GET" }).then(
    (response) => response
  );
});

export const getServicesByLocationId = createAsyncThunk("getPractitionerByServiceId", (id) => {
  return apiCall({ url: `${TECHNICIANS.getServicesByLocation(id)}`, method: "GET" }).then((response) => response);
});

export default technicians.reducer;
