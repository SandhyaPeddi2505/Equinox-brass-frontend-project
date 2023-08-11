import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { APPOINTMENTS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  recurringData: [],
  recurringError: {},
  recurringCheckState: { state: "", data: false },
  recurringPayloadCheck: { state: "", data: {} },
  multiRecurringPayload: { state: "", data: [] }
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
      state.multiRecurringPayload = { state: "", data: [] };
    },
    popMultiRecurringPayload: (state, action) => {
      const serviceIdToRemove = action.payload;
      state.multiRecurringPayload.data = state.multiRecurringPayload.data.filter(
        (item) => item.serviceId !== serviceIdToRemove
      );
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
  }
});

export const getPractitionersAvailabilities = createAsyncThunk("practitionerTimeslotDetails", (data) => {
  return apiCall({ url: APPOINTMENTS.getPractitionerTImeslots(), method: "POST", data }).then((response) => response);
});

export const createAppointment = createAsyncThunk("createAppointment", (data) => {
  return apiCall({ url: APPOINTMENTS.createAppointment(), method: "POST", data }).then((response) => response);
});
export const updateAppointment = createAsyncThunk("updateAppointment", (data) => {
  return apiCall({ url: APPOINTMENTS.updateAppointment(), method: "PUT", data }).then((response) => response);
});
export const fetchAddonsByServices = createAsyncThunk("fetchAddonsByServices", (data) => {
  return apiCall({ url: APPOINTMENTS.fetchAddonsByServices(data), method: "POST", data }).then((response) => response);
});
export const fetcCheckAvailiblityServices = createAsyncThunk("fetcCheckAvailiblityServices", (data) => {
  return apiCall({ url: APPOINTMENTS.fetchCheckAvailiblityServices(data), method: "POST", data }).then(
    (response) => response
  );
});
export const fetchServicesByLocationId = createAsyncThunk("fetchAddonsByServices", (locationId) => {
  return apiCall({ url: APPOINTMENTS.fetchServicesByLocation(locationId), method: "GET" }).then((response) => response);
});

export const fetchServicesByLocationIdAndTrainer = createAsyncThunk(
  "fetchAddonsByServicesByTrainer",
  (locationId, trainerId) => {
    console.log("inside", locationId, trainerId);
    // return apiCall({ url: APPOINTMENTS.fetchServicesByLocation(locationId), method: "GET" }).then((response) => response);
    return {
      status: "Success",
      data: [
        {
          serviceGroupId: 70,
          serviceGroupName: "bodywork",
          services: [
            {
              id: 276,
              eventGroupId: 70,
              parentServiceId: 0,
              isServiceGroup: true,
              name: "Pre-natal",
              duration: 0,
              description: "Pre-natal description",
              displayName: "Pre-natal",
              orgClientId: 1,
              isActive: true,
              createdOn: "2023-08-07T10:25:15.308+00:00",
              modifiedOn: "2023-08-08T06:44:02.782+00:00",
              createdBy: "Pilates.tuser1est@equinox.com",
              modifiedBy: "Pilates.tuser1est@equinox.com",
              eventServiceType: "REGULAR",
              instructions: "",
              prepTime: 0,
              cleanupTime: 0,
              basePrice: 0.0,
              addOnEventTypeIds: [],
              complementoryEventTypeIds: [],
              showInMemberApp: true,
              masterServicesId: 276,
              services: [
                {
                  id: 277,
                  eventGroupId: 70,
                  parentServiceId: 276,
                  isServiceGroup: false,
                  name: "50 min",
                  duration: 50,
                  description: "SC Pre-natal 50 min Description",
                  displayName: "50 min",
                  orgClientId: 1,
                  isActive: true,
                  createdOn: "2023-08-07T10:26:18.720+00:00",
                  modifiedOn: "2023-08-08T10:55:29.208+00:00",
                  createdBy: "Pilates.tuser1est@equinox.com",
                  modifiedBy: "Pilates.tuser1est@equinox.com",
                  eventServiceType: "REGULAR",
                  instructions: "SC Pre-natal 50 min Instruction",
                  eventCode: "20542053",
                  prepTime: 0,
                  cleanupTime: 10,
                  basePrice: 0.0,
                  addOnEventTypeIds: [281],
                  complementoryEventTypeIds: [],
                  isPricingByLocation: true,
                  showInMemberApp: true,
                  masterServicesName: "Pre-natal",
                  taxdetails: {
                    taxGroupId: "1",
                    taxGroup: "CA Tax",
                    tax: null
                  },
                  services: []
                },
                {
                  id: 280,
                  eventGroupId: 70,
                  parentServiceId: 276,
                  isServiceGroup: false,
                  name: "80 Min.",
                  duration: 80,
                  description: "SC Pre-natal 80 min Description",
                  displayName: "80 Min.",
                  orgClientId: 1,
                  isActive: true,
                  createdOn: "2023-08-07T10:34:00.046+00:00",
                  modifiedOn: "2023-08-09T10:17:02.358+00:00",
                  createdBy: "Pilates.tuser1est@equinox.com",
                  modifiedBy: "Pilates.tuser1est@equinox.com",
                  eventServiceType: "REGULAR",
                  instructions: "SC Pre-natal 80 min Instructions",
                  eventCode: "25863534",
                  prepTime: 0,
                  cleanupTime: 10,
                  basePrice: 20.9,
                  addOnEventTypeIds: [],
                  complementoryEventTypeIds: [],
                  isPricingByLocation: true,
                  showInMemberApp: true,
                  masterServicesName: "Pre-natal",
                  taxdetails: {
                    taxGroupId: "Service Tax",
                    taxGroup: "Service Tax",
                    tax: "4.5"
                  },
                  services: []
                },
                {
                  id: 309,
                  eventGroupId: 70,
                  parentServiceId: 276,
                  isServiceGroup: false,
                  name: "90 min",
                  duration: 80,
                  description: "90 min",
                  displayName: "90 min",
                  orgClientId: 1,
                  isActive: true,
                  createdOn: "2023-08-08T10:30:42.000+00:00",
                  createdBy: "Pilates.tuser1est@equinox.com",
                  eventServiceType: "REGULAR",
                  remarks: "",
                  instructions: "instruction",
                  eventCode: "17301099",
                  prepTime: 10,
                  cleanupTime: 10,
                  basePrice: 193.33,
                  minClient: 1,
                  maxClient: 1,
                  addOnEventTypeIds: [300],
                  complementoryEventTypeIds: [299],
                  isPricingByLocation: true,
                  masterServicesName: "Pre-natal",
                  taxdetails: {
                    taxGroupId: "Service Tax",
                    taxGroup: "Service Tax",
                    tax: "4.5"
                  },
                  masterServicesId: 302,
                  services: []
                },
                {
                  id: 315,
                  eventGroupId: 70,
                  parentServiceId: 276,
                  isServiceGroup: false,
                  name: "120 min",
                  duration: 120,
                  description: "120 Min",
                  displayName: "120 Min",
                  orgClientId: 1,
                  isActive: true,
                  createdOn: "2023-08-08T10:51:53.701+00:00",
                  createdBy: "Pilates.tuser1est@equinox.com",
                  eventServiceType: "REGULAR",
                  remarks: "",
                  instructions: "",
                  eventCode: "22263319",
                  prepTime: 10,
                  cleanupTime: 10,
                  basePrice: 1043.96,
                  minClient: 1,
                  maxClient: 1,
                  addOnEventTypeIds: [],
                  complementoryEventTypeIds: [282],
                  isPricingByLocation: true,
                  masterServicesName: "Pre-natal",
                  taxdetails: {
                    taxGroupId: "Service Tax",
                    taxGroup: "Service Tax",
                    tax: "4.5"
                  },
                  masterServicesId: 310,
                  services: []
                },
                {
                  id: 318,
                  eventGroupId: 70,
                  parentServiceId: 276,
                  isServiceGroup: false,
                  name: "hydrafacail",
                  duration: 20,
                  description: "",
                  displayName: "HydraFacail",
                  orgClientId: 1,
                  isActive: true,
                  createdOn: "2023-08-09T10:26:34.740+00:00",
                  createdBy: "Pilates.tuser1est@equinox.com",
                  eventServiceType: "ADDON",
                  remarks: "",
                  instructions: "",
                  eventCode: "20",
                  prepTime: 20,
                  cleanupTime: 20,
                  basePrice: 0.0,
                  minClient: 1,
                  maxClient: 1,
                  addOnEventTypeIds: [],
                  complementoryEventTypeIds: [],
                  isPricingByLocation: true,
                  masterServicesName: "Pre-natal",
                  masterServicesId: 310,
                  services: []
                }
              ]
            }
          ],
          iconURL: "specialities",
          isActive: null
        }
      ],
      count: 1
    };
  }
);

export const {
  setEventRecurringState,
  settRecurringPayload,
  setMultiRecurringPayload,
  resetMultiRecurringPayload,
  popMultiRecurringPayload
} = appointmentSlice.actions;
export default appointmentSlice.reducer;
