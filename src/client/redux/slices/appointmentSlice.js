import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { APPOINTMENTS } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";
import { apiCall } from "@config/http-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  recurringData: [],
  recurringError: {},
  recurringCheckState: { state: "", data: false },
  recurringPayloadCheck: { state: "", data: {} },
  multiRecurringPayload: { state: "", data: [] },
  multiRecurringWithStatusPayload: { state: "", data: [] },
  intakeFormData: {},
  practionerServices: { loading: false, data: [], error: "" },
  getAddonsByService: { loading: false, data: [], error: "" },
  getServiceDiscounts: { loading: false, data: [], error: "" }
};

export const appointmentSlice = createSlice({
  name: REDUX_KEYS.APPOINTMENT,
  initialState,
  reducers: {
    setEventRecurringState: (state, action) => {
      state.recurringCheckState = action.payload;
    },
    settRecurringPayload: (state, action) => {
      state.recurringPayloadCheck = action.payload;
    },
    setMultiRecurringPayload: (state, action) => {
      const payload = action?.payload;
      const existingDataIndex = state.multiRecurringPayload.data.findIndex(
        (item) => item.serviceId === payload?.data.serviceId
      );
      state.multiRecurringPayload.state = payload?.state;

      if (existingDataIndex !== -1) {
        state.multiRecurringPayload.data[existingDataIndex] = payload?.data;
      } else {
        state.multiRecurringPayload.data.push(payload?.data);
      }
    },
    resetMultiRecurringPayload: (state) => {
      return {
        ...state,
        multiRecurringPayload: { state: "", data: [] }
      };
    },
    popMultiRecurringPayload: (state, action) => {
      const serviceIdToRemove = action.payload;
      state.multiRecurringPayload.data = state.multiRecurringPayload.data.filter(
        (item) => item.serviceId !== serviceIdToRemove
      );
    },
    setMultiRecurringStatusPayload: (state, action) => {
      const payload = action?.payload;
      const existingDataIndex = state.multiRecurringWithStatusPayload.data.findIndex(
        (item) => item.serviceId === payload?.data.serviceId
      );
      state.multiRecurringWithStatusPayload.state = payload?.state;

      if (existingDataIndex !== -1) {
        state.multiRecurringWithStatusPayload.data[existingDataIndex] = payload?.data;
      } else {
        state.multiRecurringWithStatusPayload.data.push(payload?.data);
      }
    },
    popMultiRecurringStatusPayload: (state, action) => {
      const serviceIdToRemove = action.payload;
      state.multiRecurringWithStatusPayload.data = state.multiRecurringWithStatusPayload.data.filter(
        (item) => item.serviceId !== serviceIdToRemove
      );
    },
    resetMultiRecurringstatusPayload: (state) => {
      return {
        ...state,
        multiRecurringWithStatusPayload: { state: "", data: [] }
      };
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getPractitionersAvailabilities.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getPractitionersAvailabilities.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getPractitionersAvailabilities.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(fetcCheckAvailiblityServices.pending, (state) => {
      state.loading = true;
      state.recurringError = "";
      state.success = "";
      state.recurringData = [];
    });
    builder.addCase(fetcCheckAvailiblityServices.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.recurringData = action.payload;
      state.recurringError = "";
    });
    builder.addCase(fetcCheckAvailiblityServices.rejected, (state, action) => {
      state.loading = false;
      state.recurringError = action.payload; // action.error.message;
    });
    builder.addCase(createAppointment.pending, (state) => {
      state.loading = true;
      state.recurringError = "";
      state.success = "";
      state.recurringData = [];
    });
    builder.addCase(createAppointment.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(createAppointment.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(fetchServicesByLocationId.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(fetchServicesByLocationId.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(fetchServicesByLocationId.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(fetchServicesByLocationIdAndTrainer.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(fetchServicesByLocationIdAndTrainer.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(fetchServicesByLocationIdAndTrainer.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(getAddonsByService.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getAddonsByService.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getAddonsByService.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(zeroDollarTransaction.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(zeroDollarTransaction.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(zeroDollarTransaction.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(practionerServices.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(practionerServices.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(practionerServices.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(getAddCardToken.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getAddCardToken.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getAddCardToken.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(getIntakeFormStatus.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.intakeFormData = {};
    });
    builder.addCase(getIntakeFormStatus.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.intakeFormData = action.payload;
      state.error = "";
    });
    builder.addCase(getIntakeFormStatus.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.intakeFormData = {};
    });
    builder.addCase(editAppointmentServices.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.intakeFormData = {};
    });
    builder.addCase(editAppointmentServices.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.intakeFormData = action.payload;
      state.error = "";
    });
    builder.addCase(editAppointmentServices.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.intakeFormData = {};
    });
    builder.addCase(getServiceDiscounts.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = {};
    });
    builder.addCase(getServiceDiscounts.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getServiceDiscounts.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = ""; // action.error.message;
      state.data = {};
    });
  }
});

export const zeroDollarTransaction = createAsyncThunk("zeroDollarTransaction", (data) => {
  return apiCall({ url: APPOINTMENTS.zeroDollarTransaction(), method: "POST", data }).then((response) => response);
});

export const practionerServices = createAsyncThunk("practionerServices", (data) => {
  return apiCall({ url: APPOINTMENTS.practionerServices(), method: "POST", data }).then((response) => response);
});
export const getAddCardToken = createAsyncThunk("getAddCardToken", (data) => {
  return apiCall({ url: APPOINTMENTS.getAddCardToken(), method: "POST", data }).then((response) => response);
});

export const getPractitionersAvailabilities = createAsyncThunk("practitionerTimeslotDetails", (data) => {
  return apiCall({ url: APPOINTMENTS.getPractitionerTImeslots(), method: "POST", data }).then((response) => response);
});

export const createAppointment = createAsyncThunk("createAppointment", (data) => {
  return apiCall({ url: APPOINTMENTS.createAppointment(), method: "POST", data }).then((response) => response);
});
export const updateAppointment = createAsyncThunk("updateAppointment", (data) => {
  return apiCall({ url: APPOINTMENTS.updateAppointment(data.appointmentId), method: "POST", data: data.payload }).then(
    (response) => response
  );
});
export const fetchAddonsByServices = createAsyncThunk("fetchAddonsByServices", (data) => {
  return apiCall({
    url: APPOINTMENTS.fetchAddonsByServices(),
    method: "POST",
    data: {
      eventTypeIds: data.serviceIdsList,
      locationId: data.locationId
    }
  }).then((response) => response);
});
export const getAddonsByService = createAsyncThunk("getAddonsByService", (data) => {
  return apiCall({
    url: APPOINTMENTS.getAddonsByService(),
    method: "POST",
    data
  }).then((response) => response);
});
export const fetcCheckAvailiblityServices = createAsyncThunk("fetcCheckAvailiblityServices", (data) => {
  return apiCall({ url: APPOINTMENTS.fetchCheckAvailiblityServices(data), method: "POST", data }).then(
    (response) => response
  );
});
export const fetchServicesByLocationId = createAsyncThunk("fetchAddonsByServices", (locationId) => {
  return apiCall({ url: APPOINTMENTS.fetchServicesByLocation(locationId), method: "GET" }).then((response) => response);
});

export const getServiceDiscounts = createAsyncThunk("getServiceDiscounts", (data) => {
  return apiCall({ url: APPOINTMENTS.getServiceDiscounts(data), method: "GET" }).then((response) => response);
});

export const fetchServicesByLocationIdAndTrainer = createAsyncThunk("fetchAddonsByServicesByTrainer", (payload) => {
  return apiCall({
    url: APPOINTMENTS.fetchServicesByLocationAndTrainer(payload.locationId, payload.trainerId),
    method: "GET"
  }).then((response) => response);
});

export const getIntakeFormStatus = createAsyncThunk("intakeFormStatus", (userId) => {
  return apiCall({
    url: APPOINTMENTS.getIntakeFormStatus(userId),
    method: "GET"
  }).then((response) => response);
  // return {
  //   summaryUrl: null,
  //   hasGender: false,
  //   trainerId: "35547E75-143B-48D9-AA67-38C208D03262",
  //   facilityId: "999",
  //   appointmentDate: null,
  //   createdDate: "2023-07-28T11:16:28",
  //   submittedDate: null,
  //   modifiedDate: "2023-09-21T09:51:38",
  //   cancelledDate: null,
  //   trainerFacilityId: null,
  //   status: "inprogress",
  //   source: "Spa",
  //   isActive: true,
  //   isSigned: false,
  //   isPreEquifit: false,
  //   isSubmitted: false
  // };
});
export const editAppointmentServices = createAsyncThunk("editAppointmentServices", (data) => {
  const apiData = JSON.parse(JSON.stringify(data));
  delete apiData.appointmentId;
  return apiCall({
    url: APPOINTMENTS.editAppointmentServicesOrAddons(data.appointmentId),
    method: "PUT",
    data: apiData
  }).then((response) => response);
});
export const reBookValidation = createAsyncThunk("reBookValidation", (data) => {
  return apiCall({
    url: APPOINTMENTS.reBookValidationURL(data),
    method: "POST",
    data: data
  }).then((response) => response);
});

export const {
  setEventRecurringState,
  settRecurringPayload,
  setMultiRecurringPayload,
  resetMultiRecurringPayload,
  popMultiRecurringPayload,
  popMultiRecurringStatusPayload,
  setMultiRecurringStatusPayload,
  resetMultiRecurringstatusPayload
} = appointmentSlice.actions;
export default appointmentSlice.reducer;
