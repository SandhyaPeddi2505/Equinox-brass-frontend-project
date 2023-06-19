import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { UNIVERSAL_CALENDAR } from "@config/api-config";

const initialState = {
  eventList: { loading: false, data: [], error: "" },
  addEvent: { loading: false, data: [], error: "" },
  editEvent: { loading: false, data: [], error: "" },
  resourceList: { loading: false, data: [], error: "" }
};

export const universalCalendarSlice = createSlice({
  name: REDUX_KEYS.UNIVERSAL_CALENDAR,
  initialState,
  reducers: {
    registerResources: (state, { payload }) => {
      state.resourceList.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterResources: (state) => {
      state.resourceList.loading = false;
      state.resourceList.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.resourceList.error = ""; // action.error.message;
      state.resourceList.data = [];
    },
    registerEvents: (state, { payload }) => {
      state.eventList.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterEvents: (state) => {
      state.eventList.loading = false;
      state.eventList.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.eventList.error = ""; // action.error.message;
      state.eventList.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getResourcesList.pending, (state) => {
      state.resourceList.loading = true;
      state.resourceList.error = "";
      state.resourceList.success = "";
      state.resourceList.data = [];
    });
    builder.addCase(getResourcesList.fulfilled, (state, action) => {
      state.resourceList.loading = false;
      state.resourceList.success = "success";
      state.resourceList.data = action.payload;
      state.resourceList.error = "";
    });
    builder.addCase(getResourcesList.rejected, (state, action) => {
      state.resourceList.loading = false;
      state.resourceList.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.resourceList.error = ""; // action.error.message;
      state.resourceList.data = [];
    });
    builder.addCase(getEventList.pending, (state) => {
      state.resourceList.loading = true;
      state.resourceList.error = "";
      state.resourceList.success = "";
      state.resourceList.data = [];
    });
    builder.addCase(getEventList.fulfilled, (state, action) => {
      state.resourceList.loading = false;
      state.resourceList.success = "success";
      state.resourceList.data = action.payload;
      state.resourceList.error = "";
    });
    builder.addCase(getEventList.rejected, (state, action) => {
      state.resourceList.loading = false;
      state.resourceList.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.resourceList.error = ""; // action.error.message;
      state.resourceList.data = [];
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

export const getEventList = createAsyncThunk("getEventList", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getEventList(), method: "GET" }).then((response) => response);
});

export const { registerResources, clearRegisterResources } = universalCalendarSlice.actions;

export default universalCalendarSlice.reducer;
