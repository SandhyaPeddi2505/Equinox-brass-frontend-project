import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SERVICEGROUP } from "@config/api-config";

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
    builder.addCase(getServiceGroups .pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getServiceGroups .fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getServiceGroups .rejected, (state, action) => {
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

export const createServiceGroup = createAsyncThunk("createServiceGroup",(data)=>{
  return apiCall({ url: SERVICEGROUP.createServiceGroup(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateServiceGroup = createAsyncThunk("updateServiceGroup", (data) => {
  console.log('✅ data from submit edit   ', data)
  
  return apiCall({ url: SERVICEGROUP.updateServiceGroup(data.id), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteServiceGroup = createAsyncThunk("deleteServiceGroup", (id) => {
  console.log('✅ id from delete grp   ', id)
  
  return apiCall({ url: SERVICEGROUP.deleteServiceGroup(id), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const { registerUser, clearRegisterUser } = serviceGroupDetails.actions;

export default serviceGroupDetails.reducer;
