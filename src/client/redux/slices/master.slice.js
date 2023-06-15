import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { MASTER } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  locationList: []
};

// Master reducers
export const masterSlice = createSlice({
  name: REDUX_KEYS.MASTER,
  initialState,
  reducers: {
    getLocations: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUser: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
      state.locationList = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(masterList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(masterList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(masterList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(masterLocationList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.locationList = [];
    });
    builder.addCase(masterLocationList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.locationList = action.payload.data;
      state.error = "";
    });
    builder.addCase(masterLocationList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.locationList = [];
    });
    builder.addCase(masterAppointmentLocations.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.locationList = [];
    });
    builder.addCase(masterAppointmentLocations.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.status;
      state.locationList = action.payload.data;
      state.error = "";
    });
    builder.addCase(masterAppointmentLocations.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.locationList = [];
    });
    // builder.addCase(masterLocations.pending, (state) => {
    //   state.loading = true;
    //   state.error = "";
    //   state.success = "";
    //   state.locationList = [];
    // });
    // builder.addCase(masterLocations.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.success = action.payload.status;
    //   state.locationList = action.payload.data;
    //   state.error = "";
    // });
    // builder.addCase(masterLocations.rejected, (state, action) => {
    //   state.loading = false;
    //   state.success = { IsSuccess: true };
    //   state.error = ""; // action.error.message;
    //   state.locationList = [];
    // });
  }
});

export const masterList = createAsyncThunk("masterList", (data) => {
  return apiCall({ url: MASTER.masterList(data), method: "GET", data }).then((response) => {
    return response;
  });
});
export const masterLocationList = createAsyncThunk("masterLocationList", (data) => {
  return apiCall({ url: MASTER.masterLocationList(), method: "GET", data }).then((response) => {
    return response;
  });
});

export const masterAppointmentLocations = createAsyncThunk("masterAppointmentLocations", (data) => {
  return apiCall({ url: MASTER.masterAppointmentLocations(), method: "GET", data }).then((response) => {
    return response;
  });
});
// export const masterLocations = createAsyncThunk("masterLocations", (data) => {
//   return apiCall({ url: MASTER.masterLocations(), method: "GET", data }).then((response) => {
//     return response;
//   });
// });

export const { registerUser, clearRegisterUser } = masterSlice.actions;

export default masterSlice.reducer;
