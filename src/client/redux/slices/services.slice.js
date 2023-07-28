import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { REDUX_KEYS } from "@config/app-config";
import { SERVICES } from "@config/api-config";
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
  }
});

export const getServicesData = createAsyncThunk("getServicesData", (data) => {
  return apiCall({ url: SERVICES.addServices("event-service/service-group/"), method: "GET", data }).then(
    (response) => {
      return response;
    }
  );
});

export const getServicesDetailsById = createAsyncThunk("getServicesDetailsById", (data) => {
  return apiCall({ url: SERVICES.getServiceDetailsById(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const addServicesData = createAsyncThunk("addServicesData", (data) => {
  return apiCall({
    url: SERVICES.addServices("event-service/event-type/saveAddonOrComplementory"),
    method: "POST",
    data
  }).then((response) => {
    return response;
  });
});

export const compleServicesData = createAsyncThunk("compleServicesData", (data) => {
  return apiCall({ url: SERVICES.compleServices("complementary"), method: "POST", data }).then((response) => {
    return response;
  });
});

export const { setServicesData, setServiceCurrentState } = services.actions;
export default services.reducer;
