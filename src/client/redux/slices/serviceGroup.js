import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { REDUX_KEYS } from "@config/app-config";
import { SERVICEGROUP } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  createData: []
};

// REGISTER MEMBER REDUCER
export const serviceGroupDetails = createSlice({
  name: REDUX_KEYS.SERVICE_GROUP,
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
    builder.addCase(getServiceGroups.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getServiceGroups.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getServiceGroups.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(createServiceGroup.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createServiceGroup.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(createServiceGroup.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(updateServiceGroup.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateServiceGroup.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(updateServiceGroup.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(deleteServiceGroup.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteServiceGroup.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(deleteServiceGroup.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
  }
});

export const getServiceGroups = createAsyncThunk("getServiceGroupsData", (data) => {
  return apiCall({ url: SERVICEGROUP.getServiceGroup(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const createServiceGroup = createAsyncThunk("createServiceGroup", (data) => {
  return apiCall({ url: SERVICEGROUP.createServiceGroup(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateServiceGroup = createAsyncThunk("updateServiceGroup", (data) => {
  return apiCall({ url: SERVICEGROUP.updateServiceGroup(), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteServiceGroup = createAsyncThunk("deleteServiceGroup", (id) => {
  return apiCall({ url: SERVICEGROUP.deleteServiceGroup(id), method: "DELETE" }).then((response) => {
    return response;
  });
});
export const getAllServiceGroups = createAsyncThunk("getServiceGroupsData", (data) => {
  return apiCall({ url: SERVICEGROUP.getAllServiceGroups(data), method: "GET", data }).then((response) => {
    return response;
  });
});
export const { registerUser, clearRegisterUser } = serviceGroupDetails.actions;

export default serviceGroupDetails.reducer;
