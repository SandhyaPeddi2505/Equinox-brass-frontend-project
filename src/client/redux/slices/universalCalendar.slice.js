import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { UNIVERSAL_CALENDAR } from "@config/api-config";

const initialState = {
  eventList: { loading: false, data: [], error: "" },
  addEvent: { loading: false, data: [], error: "" },
  editEvent: { loading: false, data: [], error: "" },
  resourceList: { loading: false, data: [], error: "" },
  eventDetails: { loading: false, data: [], error: "" },
  updateMarkAsPaid: { loading: false, data: [], error: "" },
  updateCheckIn: { loading: false, data: [], error: "" },
  availableSlots: { loading: false, data: [], error: "" },
  weeklyEvents: { loading: false, data: [], error: "" },
  updateEvent: { loading: false, data: [], error: "" },
  cancelReasons: { loading: false, data: [], error: "" },
  updateGratuity: { loading: false, data: [], error: "" }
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
    registerUpdateCheckIn: (state, { payload }) => {
      state.updateCheckIn.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUpdateCheckIn: (state) => {
      state.updateCheckIn.loading = false;
      state.updateCheckIn.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.updateCheckIn.error = ""; // action.error.message;
      state.updateCheckIn.data = [];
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
    builder.addCase(getCancelReasons.pending, (state) => {
      state.cancelReasons.loading = true;
      state.cancelReasons.error = "";
      state.cancelReasons.success = "";
      state.cancelReasons.data = [];
    });
    builder.addCase(getCancelReasons.fulfilled, (state, action) => {
      state.cancelReasons.loading = false;
      state.cancelReasons.success = "success";
      state.cancelReasons.data = action.payload;
      state.cancelReasons.error = "";
    });
    builder.addCase(getCancelReasons.rejected, (state, action) => {
      state.cancelReasons.loading = false;
      state.cancelReasons.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.cancelReasons.error = ""; // action.error.message;
      state.cancelReasons.data = [];
    });
    builder.addCase(getAvailableSlots.pending, (state) => {
      state.availableSlots.loading = true;
      state.availableSlots.error = "";
      state.availableSlots.success = "";
      state.availableSlots.data = [];
    });
    builder.addCase(getAvailableSlots.fulfilled, (state, action) => {
      state.availableSlots.loading = false;
      state.availableSlots.success = "success";
      state.availableSlots.data = action.payload;
      state.availableSlots.error = "";
    });
    builder.addCase(getAvailableSlots.rejected, (state, action) => {
      state.availableSlots.loading = false;
      state.availableSlots.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.availableSlots.error = ""; // action.error.message;
      state.availableSlots.data = [];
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
    builder.addCase(updateMarkAsPaid.pending, (state) => {
      state.updateMarkAsPaid.loading = true;
      state.updateMarkAsPaid.error = "";
      state.updateMarkAsPaid.success = "";
      state.updateMarkAsPaid.data = [];
    });
    builder.addCase(updateMarkAsPaid.fulfilled, (state, action) => {
      state.updateMarkAsPaid.loading = false;
      state.updateMarkAsPaid.success = "success";
      state.updateMarkAsPaid.data = [action.payload];
      state.updateMarkAsPaid.error = "";
    });
    builder.addCase(updateMarkAsPaid.rejected, (state, action) => {
      state.updateMarkAsPaid.loading = false;
      state.updateMarkAsPaid.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.updateMarkAsPaid.error = ""; // action.error.message;
      state.updateMarkAsPaid.data = [];
    });
    builder.addCase(updateCheckIn.pending, (state) => {
      state.updateCheckIn.loading = true;
      state.updateCheckIn.error = "";
      state.updateCheckIn.success = "";
      state.updateCheckIn.data = [];
    });
    builder.addCase(updateCheckIn.fulfilled, (state, action) => {
      state.updateCheckIn.loading = false;
      state.updateCheckIn.success = "success";
      state.updateCheckIn.data = [action.payload];
      state.updateCheckIn.error = "";
    });
    builder.addCase(updateCheckIn.rejected, (state, action) => {
      state.updateCheckIn.eventDetails.loading = false;
      state.updateCheckIn.eventDetails.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.updateCheckIn.eventDetails.error = ""; // action.error.message;
      state.updateCheckIn.eventDetails.data = [];
    });
    builder.addCase(updateGratuity.pending, (state) => {
      state.updateGratuity.loading = true;
      state.updateGratuity.error = "";
      state.updateGratuity.success = "";
      state.updateGratuity.data = [];
    });
    builder.addCase(updateGratuity.fulfilled, (state, action) => {
      state.updateGratuity.loading = false;
      state.updateGratuity.success = "success";
      state.updateGratuity.data = [action.payload];
      state.updateGratuity.error = "";
    });
    builder.addCase(updateGratuity.rejected, (state, action) => {
      state.updateGratuity.eventDetails.loading = false;
      state.updateGratuity.eventDetails.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.updateGratuity.eventDetails.error = ""; // action.error.message;
      state.updateGratuity.eventDetails.data = [];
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
    builder.addCase(getWeeklyEventsList.fulfilled, (state, action) => {
      state.weeklyEvents.loading = false;
      state.weeklyEvents.success = "success";
      state.weeklyEvents.data = [action.payload];
      state.weeklyEvents.error = "";
    });
    builder.addCase(getWeeklyEventsList.rejected, (state, action) => {
      state.weeklyEvents.loading = false;
      state.weeklyEvents.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.weeklyEvents.error = ""; // action.error.message;
      state.weeklyEvents.data = [];
    });
    builder.addCase(getWeeklyEventsList.pending, (state) => {
      state.weeklyEvents.loading = true;
      state.weeklyEvents.error = "";
      state.weeklyEvents.success = "";
      state.weeklyEvents.data = [];
    });
    builder.addCase(updateEvent.fulfilled, (state, action) => {
      state.updateEvent.loading = false;
      state.updateEvent.success = "success";
      state.updateEvent.data = [action.payload];
      state.updateEvent.error = "";
    });
    builder.addCase(updateEvent.rejected, (state, action) => {
      state.updateEvent.loading = false;
      state.updateEvent.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.updateEvent.error = ""; // action.error.message;
      state.updateEvent.data = [];
    });
    builder.addCase(updateEvent.pending, (state) => {
      state.updateEvent.loading = true;
      state.updateEvent.error = "";
      state.updateEvent.success = "";
      state.updateEvent.data = [];
    });
    builder.addCase(getResourcesListV2.fulfilled, (state, action) => {
      state.getResourcesListV2.loading = false;
      state.getResourcesListV2.success = "success";
      state.getResourcesListV2.data = [action.payload];
      state.getResourcesListV2.error = "";
    });
    builder.addCase(getResourcesListV2.rejected, (state, action) => {
      state.getResourcesListV2.loading = false;
      state.getResourcesListV2.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.getResourcesListV2.error = ""; // action.error.message;
      state.getResourcesListV2.data = [];
    });
    builder.addCase(getResourcesListV2.pending, (state) => {
      state.getResourcesListV2.loading = true;
      state.getResourcesListV2.error = "";
      state.getResourcesListV2.success = "";
      state.getResourcesListV2.data = [];
    });
    builder.addCase(getOtherAppointmentOptions.fulfilled, (state, action) => {
      state.getOtherAppointmentOptions.loading = false;
      state.getOtherAppointmentOptions.success = "success";
      state.getOtherAppointmentOptions.data = [action.payload];
      state.getOtherAppointmentOptions.error = "";
    });
    builder.addCase(getOtherAppointmentOptions.rejected, (state, action) => {
      state.getOtherAppointmentOptions.loading = false;
      state.getOtherAppointmentOptions.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.getOtherAppointmentOptions.error = ""; // action.error.message;
      state.getOtherAppointmentOptions.data = [];
    });
    builder.addCase(getOtherAppointmentOptions.pending, (state) => {
      state.getOtherAppointmentOptions.loading = true;
      state.getOtherAppointmentOptions.error = "";
      state.getOtherAppointmentOptions.success = "";
      state.getOtherAppointmentOptions.data = [];
    });
    builder.addCase(getOtherAppointmentCreate.fulfilled, (state, action) => {
      state.getOtherAppointmentCreate.loading = false;
      state.getOtherAppointmentCreate.success = "success";
      state.getOtherAppointmentCreate.data = [action.payload];
      state.getOtherAppointmentCreate.error = "";
    });
    builder.addCase(getOtherAppointmentCreate.rejected, (state, action) => {
      state.getOtherAppointmentCreate.loading = false;
      state.getOtherAppointmentCreate.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.getOtherAppointmentCreate.error = ""; // action.error.message;
      state.getOtherAppointmentCreate.data = [];
    });
    builder.addCase(getOtherAppointmentCreate.pending, (state) => {
      state.getOtherAppointmentCreate.loading = true;
      state.getOtherAppointmentCreate.error = "";
      state.getOtherAppointmentCreate.success = "";
      state.getOtherAppointmentCreate.data = [];
    });
  }
});

export const getResourcesList = createAsyncThunk("getResourcesList", (payload) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getResourcesList(), method: "PUT", data: payload }).then(
    (response) => response
  );
});

export const getOtherAppointmentOptions = createAsyncThunk("getOtherAppointmentOptions", () => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getOtherAppointmentOptions(), method: "GET" }).then((response) => response);
});

export const getOtherAppointmentCreate = createAsyncThunk("getOtherAppointmentCreate", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getOtherAppointmentOptions(), method: "POST", data }).then(
    (response) => response
  );
});

export const getResourcesListV2 = createAsyncThunk("getResourcesListV2", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getResourcesListV2(data), method: "PUT", data: data.payload }).then(
    (response) => response
  );
});

export const getAvailableSlots = createAsyncThunk("getAvailableSlots", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getAvailableSlots(data), method: "GET" }).then((response) => response);
});

export const getEventList = createAsyncThunk("getEventList", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getEventList(), method: "GET" }).then((response) => response);
});

export const getEventDetails = createAsyncThunk("getEventDetails", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getEventDetails(data), method: "GET" }).then((response) => response);
});

export const cancelEvent = createAsyncThunk("cancelEvent", (payload) => {
  return apiCall({
    url: UNIVERSAL_CALENDAR.cancelEvent(payload.eventInstanceId),
    method: "PUT",
    data: payload.newReqPayload
  }).then((response) => {
    return response;
  });
});

export const getCancelReasons = createAsyncThunk("getCancelReasons", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.getCancelReasons(), method: "GET" }).then((response) => response);
});

export const { registerResources, clearRegisterResources } = universalCalendarSlice.actions;

export const updateMarkAsPaid = createAsyncThunk("updateMarkAsPaid", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.updateMarkAsPaid(), method: "PUT", data }).then((response) => {
    return response;
  });
});
export const updateEvent = createAsyncThunk("updateEvent", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.updateEvent(data.appointmentId), method: "PUT", data }).then((response) => {
    return response;
  });
});
export const updateCheckIn = createAsyncThunk("updateCheckIn", (body) => {
  const data = body?.body;
  return apiCall({ url: UNIVERSAL_CALENDAR.updateCheckIn(body?.params), method: "PUT", data }).then((response) => {
    return response;
  });
});
export const updateGratuity = createAsyncThunk("updateGratuity", (body) => {
  const data = body?.body;
  return apiCall({ url: UNIVERSAL_CALENDAR.updateGratuity(body?.params), method: "PUT", data }).then((response) => {
    return response;
  });
});
export const getWeeklyEventsList = createAsyncThunk("getWeeklyEventsList", (data) => {
  return apiCall({
    url: UNIVERSAL_CALENDAR.weekAppointments(data?.locationId, data?.startDate, data?.endDate, data?.employeeId),
    method: "GET"
  }).then((response) => {
    return response;
  });
});
export const calendarFilter = createAsyncThunk("calendarFilter", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.calendarFilter(data), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const addOtherAppointment = createAsyncThunk("addOtherAppointment", (data) => {
  return apiCall({ url: UNIVERSAL_CALENDAR.addOtherAppointment(data), method: "POST", data }).then((response) => {
    return response;
  });
});
export default universalCalendarSlice.reducer;
