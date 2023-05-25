import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SERVICEDETAILS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  createData: []
};

// REGISTER MEMBER REDUCER
export const serviceGroupDetails = createSlice({
  name: REDUX_KEYS.SERVICE_DETAILS,
  initialState,
  reducers: {
    getServiceDetails: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    createServiceDetails: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false };
      state.error = "";
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getServiceDetailsById.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getServiceDetailsById.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getServiceDetailsById.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(createServiceDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createServiceDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(createServiceDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(updateServiceDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateServiceDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(updateServiceDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
    builder.addCase(deleteServiceDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteServiceDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(deleteServiceDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
  }
});

export const getServiceDetailsById = createAsyncThunk("getServiceDetailsById", (data) => {
  return apiCall({ url: SERVICEDETAILS.getServiceDetailsById(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const createServiceDetails = createAsyncThunk("createServiceDetails",(data)=>{
  //console.log({data});
  return apiCall({ url: SERVICEDETAILS.createServiceDetails(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateServiceDetails = createAsyncThunk("updateServiceDetails", (data) => {
  return apiCall({ url: SERVICEDETAILS.updateServiceDetails(data.id), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteServiceDetails = createAsyncThunk("deleteServiceDetails", (id) => {
  return apiCall({ url: SERVICEDETAILS.deleteServiceGroup(id), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const { registerUser, clearRegisterUser } = serviceGroupDetails.actions;

export default serviceGroupDetails.reducer;