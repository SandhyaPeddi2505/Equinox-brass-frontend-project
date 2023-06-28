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
  // return apiCall({ url: SERVICEGROUP.getServiceGroup(data), method: "GET", data }).then((response) => {
  //   return response;
  // });
  return {
    status: "Success",

    data: [
      {
        serviceGroupId: 3,

        serviceGroupName: "Body Work",

        description: "Body Work",

        displayName: "Body Work",

        orgClientId: 0,

        services: [
          {
            serviceId: 16,

            serviceName: "deep massage",

            displayName: "Deep Massage",

            eventServiceType: "REGULAR",

            duration: 42,

            description: "Deep Massage",

            orgClientId: 1,

            isActive: true,

            createdOn: "2023-06-26T09:34:45.387+00:00",

            modifiedOn: null,

            createdBy: "Pilates.tuser1est@equinox.com",

            modifiedBy: null,

            remarks: null,

            instructions: "spa",

            eventCategory: null,

            eventSubCategory: null,

            evetClassification: null,

            eventCode: null,

            prepTime: 23,

            cleanupTime: 14,

            basePrice: 3030.0,

            complimentaryEventTypeId: null,

            minClient: null,

            maxClient: null,

            isPricingByLocation: true,

            addOnEventTypeIds: [],

            complementoryEventTypeIds: [],

            subServices: []
          },

          {
            serviceId: 11,

            serviceName: "waxing",

            displayName: "Waxing display",

            eventServiceType: "REGULAR",

            duration: 42,

            description: "Waxing desc",

            orgClientId: 1,

            isActive: true,

            createdOn: "2023-06-26T06:09:24.920+00:00",

            modifiedOn: null,

            createdBy: "Pilates.tuser1est@equinox.com",

            modifiedBy: null,

            remarks: null,

            instructions: "spa",

            eventCategory: null,

            eventSubCategory: null,

            evetClassification: null,

            eventCode: null,

            prepTime: 23,

            cleanupTime: 14,

            basePrice: 3030.0,

            complimentaryEventTypeId: null,

            minClient: null,

            maxClient: null,

            isPricingByLocation: true,

            addOnEventTypeIds: [],

            complementoryEventTypeIds: [],

            subServices: [
              {
                serviceId: 15,

                serviceName: "chest & back waxing",

                displayName: "Chest & back waxing",

                eventServiceType: "REGULAR",

                duration: 42,

                description: "Chest & back waxingt",

                orgClientId: 1,

                isActive: true,

                createdOn: "2023-06-26T09:33:12.514+00:00",

                modifiedOn: null,

                createdBy: "Pilates.tuser1est@equinox.com",

                modifiedBy: null,

                remarks: null,

                instructions: "spa",

                eventCategory: null,

                eventSubCategory: null,

                evetClassification: null,

                eventCode: null,

                prepTime: 23,

                cleanupTime: 14,

                basePrice: 3030.0,

                complimentaryEventTypeId: null,

                minClient: null,

                maxClient: null,

                isPricingByLocation: true,

                addOnEventTypeIds: [],

                complementoryEventTypeIds: [],

                subSubServices: []
              },

              {
                serviceId: 12,

                serviceName: "neck & face waxing",

                displayName: "Neck and Face waxing display",

                eventServiceType: "REGULAR",

                duration: 42,

                description: "Neck and Face waxing desc",

                orgClientId: 1,

                isActive: true,

                createdOn: "2023-06-26T06:10:46.224+00:00",

                modifiedOn: null,

                createdBy: "Pilates.tuser1est@equinox.com",

                modifiedBy: null,

                remarks: null,

                instructions: "spa",

                eventCategory: null,

                eventSubCategory: null,

                evetClassification: null,

                eventCode: null,

                prepTime: 23,

                cleanupTime: 14,

                basePrice: 3030.0,

                complimentaryEventTypeId: null,

                minClient: null,

                maxClient: null,

                isPricingByLocation: true,

                addOnEventTypeIds: [],

                complementoryEventTypeIds: [],

                subSubServices: [
                  {
                    serviceId: 13,

                    serviceName: "eye brow shaping",

                    displayName: "Eye brow shaping display",

                    eventServiceType: "REGULAR",

                    duration: 42,

                    description: "Eye brow shaping desc",

                    orgClientId: 1,

                    isActive: true,

                    createdOn: "2023-06-26T06:14:38.892+00:00",

                    modifiedOn: null,

                    createdBy: "Pilates.tuser1est@equinox.com",

                    modifiedBy: null,

                    remarks: null,

                    instructions: "spa",

                    eventCategory: null,

                    eventSubCategory: null,

                    evetClassification: null,

                    eventCode: null,

                    prepTime: 23,

                    cleanupTime: 14,

                    basePrice: 3030.0,

                    complimentaryEventTypeId: null,

                    minClient: null,

                    maxClient: null,

                    isPricingByLocation: true,

                    addOnEventTypeIds: [],

                    complementoryEventTypeIds: []
                  },

                  {
                    serviceId: 14,

                    serviceName: "facial hair removal treatment",

                    displayName: "Facial hair Removal Treatment",

                    eventServiceType: "REGULAR",

                    duration: 42,

                    description: "Facial hair Removal Treatment",

                    orgClientId: 1,

                    isActive: true,

                    createdOn: "2023-06-26T08:58:31.392+00:00",

                    modifiedOn: null,

                    createdBy: "Pilates.tuser1est@equinox.com",

                    modifiedBy: null,

                    remarks: null,

                    instructions: "spa",

                    eventCategory: null,

                    eventSubCategory: null,

                    evetClassification: null,

                    eventCode: null,

                    prepTime: 23,

                    cleanupTime: 14,

                    basePrice: 3030.0,

                    complimentaryEventTypeId: null,

                    minClient: null,

                    maxClient: null,

                    isPricingByLocation: true,

                    addOnEventTypeIds: [],

                    complementoryEventTypeIds: []
                  }
                ]
              }
            ]
          }
        ],

        createdOn: "2023-06-26T06:06:46.912+00:00",

        modifiedOn: null,

        createdBy: "1",

        modifiedBy: null,

        colorCode: "Yellow",

        iconURL: "c://Images/icon_1.png",

        isActive: true
      }
    ],

    count: 1
  };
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

export const { registerUser, clearRegisterUser } = serviceGroupDetails.actions;

export default serviceGroupDetails.reducer;
