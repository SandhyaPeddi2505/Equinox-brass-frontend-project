import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { UNIVERSAL_CALENDAR } from "@config/api-config";

const initialState = {
  eventList: { loading: false, data: [], error: "" },
  addEvent: { loading: false, data: [], error: "" },
  editEvent: { loading: false, data: [], error: "" },
  resourceList: { loading: false, data: [], error: "" },
  eventDetails: { loading: false, data: [], error: "" }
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
    },
    registerEventDetails: (state, { payload }) => {
      state.eventDetails.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterEventDetails: (state) => {
      state.eventDetails.loading = false;
      state.eventDetails.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.eventDetails.error = ""; // action.error.message;
      state.eventDetails.data = [];
    },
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
      state.eventList.loading = true;
      state.eventList.error = "";
      state.eventList.success = "";
      state.eventList.data = [];
    });
    builder.addCase(getEventList.fulfilled, (state, action) => {
      state.eventList.loading = false;
      state.eventList.success = "success";
      state.eventList.data = action.payload;
      state.eventList.error = "";
    });
    builder.addCase(getEventList.rejected, (state, action) => {
      state.eventList.loading = false;
      state.eventList.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.eventList.error = ""; // action.error.message;
      state.eventList.data = [];
    });
    builder.addCase(getEventDetails.pending, (state) => {
      state.eventDetails.loading = true;
      state.eventDetails.error = "";
      state.eventDetails.success = "";
      state.eventDetails.data = [];
    });
    builder.addCase(getEventDetails.fulfilled, (state, action) => {
      state.eventDetails.loading = false;
      state.eventDetails.success = "success";
      state.eventDetails.data = action.payload;
      state.eventDetails.error = "";
    });
    builder.addCase(getEventDetails.rejected, (state, action) => {
      state.eventDetails.loading = false;
      state.eventDetails.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.eventDetails.error = ""; // action.error.message;
      state.eventDetails.data = [];
    });
    builder.addCase(cancelEvent.pending, (state) => {
      state.eventDetails.loading = true;
      state.eventDetails.error = "";
      state.eventDetails.success = "";
      state.eventDetails.data = [];
    });
    builder.addCase(cancelEvent.fulfilled, (state, action) => {
      state.eventDetails.loading = false;
      state.eventDetails.success = "success";
      state.eventDetails.data = action.payload;
      state.eventDetails.error = "";
    });
    builder.addCase(cancelEvent.rejected, (state, action) => {
      state.eventDetails.loading = false;
      state.eventDetails.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.eventDetails.error = ""; // action.error.message;
      state.eventDetails.data = [];
    });
  }
});

export const getResourcesList = createAsyncThunk("getResourcesList", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getResourcesList(data), method: "GET" }).then((response) => response);
});

export const getEventList = createAsyncThunk("getEventList", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getEventList(), method: "GET" }).then((response) => response);
});

export const getEventDetails = createAsyncThunk("getEventDetails", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getEventDetails(), method: "GET" }).then((response) => response)
});

export const cancelEvent = createAsyncThunk("cancelEvent", (payload) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.cancelEvent(payload), method: "PUT", data: payload }).then((response) => {
    return response;
  });
});

export const { registerResources, clearRegisterResources } = universalCalendarSlice.actions;

export default universalCalendarSlice.reducer;
