import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { REDUX_KEYS } from "@config/app-config";
import { STANDARDAVAILABILITY } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

export const standardAvailablitySlice = createSlice({
  name: REDUX_KEYS.STANDARD_AVAILABILITY,
  initialState,
  reducers: {
    registerAvailability: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterAvailability: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(standardAvailabilityList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(standardAvailabilityList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(standardAvailabilityList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createAvailability.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createAvailability.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(createAvailability.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(updateAvailability.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateAvailability.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(updateAvailability.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(deleteAvailability.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteAvailability.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.error = "";
    });
    builder.addCase(deleteAvailability.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const createAvailability = createAsyncThunk("createAvailability", (data) => {
  return apiCall({ url: STANDARDAVAILABILITY.create(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateAvailability = createAsyncThunk("updateAvailability", (data) => {
  return apiCall({ url: STANDARDAVAILABILITY.update(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const deleteAvailability = createAsyncThunk("deleteAvailability", (req) => {
  const data = req.body;
  return apiCall({ url: STANDARDAVAILABILITY.delete(req.queryParams), method: "DELETE", data }).then((response) => {
    return response;
  });
});

export const standardAvailabilityList = createAsyncThunk("standardAvailabilityList", (data) => {
  return apiCall({ url: STANDARDAVAILABILITY.standardAvailabilityList(data), method: "GET" }).then(
    (response) => response
  );
});

export const { registerAvailability, clearRegisterAvailability } = standardAvailablitySlice.actions;

export default standardAvailablitySlice.reducer;
