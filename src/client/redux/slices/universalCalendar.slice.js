import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { UNIVERSAL_CALENDAR } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

export const universalCalendarSlice = createSlice({
  name: REDUX_KEYS.UNIVERSAL_CALENDAR,
  initialState,
  reducers: {
    registerResources: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterResources: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getResourcesList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getResourcesList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getResourcesList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    // builder.addCase(createAvailability.pending, (state) => {
    //   state.loading = true;
    //   state.error = "";
    //   state.success = "";
    //   state.data = [];
    // });
    // builder.addCase(createAvailability.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.success = "success";
    //   state.data = [action.payload];
    //   state.error = "";
    // });
    // builder.addCase(createAvailability.rejected, (state, action) => {
    //   state.loading = false;
    //   state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
    //   state.error = ""; // action.error.message;
    //   state.data = [];
    // });
    // builder.addCase(updateAvailability.pending, (state) => {
    //   state.loading = true;
    //   state.error = "";
    //   state.success = "";
    //   state.data = [];
    // });
    // builder.addCase(updateAvailability.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.success = "success";
    //   state.data = [action.payload];
    //   state.error = "";
    // });
    // builder.addCase(updateAvailability.rejected, (state, action) => {
    //   state.loading = false;
    //   state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
    //   state.error = ""; // action.error.message;
    //   state.data = [];
    // });
    // builder.addCase(deleteAvailability.pending, (state) => {
    //   state.loading = true;
    //   state.error = "";
    //   state.success = "";
    //   state.data = [];
    // });
    // builder.addCase(deleteAvailability.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.success = "success";
    //   state.error = "";
    // });
    // builder.addCase(deleteAvailability.rejected, (state, action) => {
    //   state.loading = false;
    //   state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
    //   state.error = ""; // action.error.message;
    //   state.data = [];
    // });
  }
});

// export const createAvailability = createAsyncThunk("createAvailability", (data) => {
//   return apiCall({ url: STANDARDAVAILABILITY.create(), method: "POST", data }).then((response) => {
//     return response;
//   });
// });

// export const updateAvailability = createAsyncThunk("updateAvailability", (data) => {
//   return apiCall({ url: STANDARDAVAILABILITY.update(), method: "PUT", data }).then((response) => {
//     return response;
//   });
// });

// export const deleteAvailability = createAsyncThunk("deleteAvailability", (data, body) => {
//   return apiCall({ url: STANDARDAVAILABILITY.delete(data), method: "DELETE", body }).then((response) => {
//     return response;
//   });
// });

export const getResourcesList = createAsyncThunk("getResourcesList", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getResourcesList(), method: "GET" }).then((response) => response);
});

export const { registerResources, clearRegisterResources } = universalCalendarSlice.actions;

export default universalCalendarSlice.reducer;
