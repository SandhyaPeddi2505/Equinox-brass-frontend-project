import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { REDUX_KEYS } from "@config/app-config";
import { SERVICES, SERVICEDETAILS } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { getAllServices, getAllServicesList } from "../utility";
const initialState = {
  addOnsData: { loading: false, success: "", data: [], error: "" },
  compleData: { loading: false, success: "", data: [], error: "" },
  setData: { loading: false, success: "", data: [], error: "" },
  serviceCurrentState: { state: "", data: {} },
  allServices: { loading: false, success: "", data: [], error: "" }
};

// SERVICE MANAGEMENT: ADD_ON, COMPLEMENTORY SERVICES
export const services = createSlice({
  name: REDUX_KEYS.SERVICES,
  initialState,
  reducers: {
    // USED FOR: WHEN SERVICE UPDATED
    setServiceCurrentState: (state, action) => {
      state.serviceCurrentState = action.payload;
    },
    setServicesData: (state, action) => {
      state.setData.data = getAllServices(action.payload);
      state.allServices.data = getAllServicesList(action.payload);
    }
  },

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
      state.addOnsData.success = "success";
      state.addOnsData.error = "";
      state.addOnsData.data = [];
    });
    builder.addCase(getServicesData.pending, (state) => {
      state.addOnsData.loading = true;
      state.addOnsData.error = "";
      state.addOnsData.success = "";
      state.addOnsData.data = [];
    });
    builder.addCase(getServicesData.fulfilled, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = "success";
      state.addOnsData.data = action.payload;
      state.addOnsData.error = "";
    });
    builder.addCase(getServicesData.rejected, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = { IsSuccess: true };
      state.addOnsData.error = "";
      state.addOnsData.data = [];
    });
    builder.addCase(refreshServiceCategoryById.pending, (state) => {
      state.addOnsData.loading = true;
      state.addOnsData.error = "";
      state.addOnsData.success = "";
      state.addOnsData.data = [];
    });
    builder.addCase(refreshServiceCategoryById.fulfilled, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = "success";
      state.addOnsData.data = action.payload;
      state.addOnsData.error = "";
    });
    builder.addCase(refreshServiceCategoryById.rejected, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = { IsSuccess: true };
      state.addOnsData.error = "";
      state.addOnsData.data = [];
    });
  }
});

export const getServicesData = createAsyncThunk("getServicesData", (data) => {
  return apiCall({ url: SERVICES.getServicesData(), method: "GET", data }).then((response) => {
    return response;
  });
});

export const getServicesDetailsById = createAsyncThunk("getServicesDetailsById", (data) => {
  return apiCall({ url: SERVICEDETAILS.getServiceDetailsById(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const refreshServiceCategoryById = createAsyncThunk("refreshServiceCategoryById", (data) => {
  return apiCall({ url: SERVICEDETAILS.refreshServiceCategoryById(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const addServicesData = createAsyncThunk("addServicesData", (data) => {
  return apiCall({
    url: SERVICES.addServices(),
    method: "POST",
    data
  }).then((response) => {
    return response;
  });
});

export const { setServicesData, setServiceCurrentState } = services.actions;
export default services.reducer;
