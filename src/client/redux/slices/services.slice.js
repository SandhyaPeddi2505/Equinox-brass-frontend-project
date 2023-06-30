import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { REDUX_KEYS } from "@config/app-config";
import { SERVICES } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  addOnsData: { loading: false, success: "", data: [], error: "" },
  compleData: { loading: false, success: "", data: [], error: "" },
  setData: { loading: false, success: "", data: [], error: "" },
  serviceCurrentState: { state: "", data: {} }
};

// SERVICE MANAGEMENT: ADD_ON, COMPLEMENTORY SERVICES
export const services = createSlice({
  name: REDUX_KEYS.SERVICES,
  initialState,
  reducers: {
    // USED FOR: WHEN SERVICE UPDATED
    setServiceCurrentState: (state, action) => {
      state.serviceCurrentState = action.payload;
    },
    setServicesData: (state, action) => {
      state.setData.data = action.payload;
    }
  },

  extraReducers: (builder) => {
    builder.addCase(addServicesData.pending, (state) => {
      state.addOnsData.loading = true;
      state.addOnsData.error = "";
      state.addOnsData.success = "";
      state.addOnsData.data = [];
    });
    builder.addCase(addServicesData.fulfilled, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = "success";
      state.addOnsData.data = action.payload;
      state.addOnsData.error = "";
    });
    builder.addCase(addServicesData.rejected, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = "success";
      state.addOnsData.error = "";
      state.addOnsData.data = [];
    });
    builder.addCase(compleServicesData.pending, (state) => {
      state.compleData.loading = true;
      state.compleData.error = "";
      state.compleData.success = "";
      state.compleData.data = [];
    });
    builder.addCase(compleServicesData.fulfilled, (state, action) => {
      state.compleData.loading = false;
      state.compleData.success = "success";
      state.compleData.data = action.payload;
      state.compleData.error = "";
    });
    builder.addCase(compleServicesData.rejected, (state, action) => {
      state.compleData.loading = false;
      state.compleData.success = { IsSuccess: true };
      state.compleData.error = "";
      state.compleData.data = [];
    });
    builder.addCase(getServicesData.pending, (state) => {
      state.addOnsData.loading = true;
      state.addOnsData.error = "";
      state.addOnsData.success = "";
      state.addOnsData.data = [];
    });
    builder.addCase(getServicesData.fulfilled, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = "success";
      state.addOnsData.data = action.payload;
      state.addOnsData.error = "";
    });
    builder.addCase(getServicesData.rejected, (state, action) => {
      state.addOnsData.loading = false;
      state.addOnsData.success = { IsSuccess: true };
      state.addOnsData.error = "";
      state.addOnsData.data = [];
    });
  }
});

export const getServicesData = createAsyncThunk("getServicesData", (data) => {
  return apiCall({ url: SERVICES.addServices("event-service/service-group/"), method: "GET", data }).then(
    (response) => {
      return response;
    }
  );
});

export const getServicesDetailsById = createAsyncThunk("getServicesDetailsById", (data) => {
  return apiCall({ url: SERVICES.getServiceDetailsById(data), method: "GET", data }).then((response) => {
    return response;
  });
  // return {
  //   status: "Success",

  //   data: {
  //     id: 11,

  //     eventGroupId: 3,

  //     parentServiceId: 0,

  //     name: "Waxing",

  //     duration: 42,

  //     description: "Waxing desc",

  //     displayName: "Waxing display",

  //     orgClientId: 1,

  //     isActive: true,

  //     createdOn: "2023-06-26T06:09:24.920+00:00",

  //     modifiedOn: null,

  //     createdBy: "Pilates.tuser1est@equinox.com",

  //     modifiedBy: null,

  //     eventServiceType: "REGULAR",

  //     remarks: null,

  //     instructions: "spa",

  //     eventCategory: null,

  //     eventSubCategory: null,

  //     evetClassification: null,

  //     eventCode: null,

  //     prepTime: 23,

  //     cleanupTime: 14,

  //     basePrice: 3030.0,

  //     complimentaryEventTypeId: null,

  //     minClient: null,

  //     maxClient: null,

  //     addOnEventTypeIds: [],

  //     complementoryEventTypeIds: [],

  //     isPricingByLocation: true,

  //     subServices: [
  //       {
  //         id: 15,

  //         eventGroupId: 3,

  //         parentServiceId: 11,

  //         name: "chest & back waxing",

  //         duration: 42,

  //         description: "Chest & back waxingt",

  //         displayName: "Chest & back waxing",

  //         orgClientId: 1,

  //         isActive: true,

  //         createdOn: "2023-06-26T09:33:12.514+00:00",

  //         modifiedOn: null,

  //         createdBy: "Pilates.tuser1est@equinox.com",

  //         modifiedBy: null,

  //         eventServiceType: "REGULAR",

  //         remarks: null,

  //         instructions: "spa",

  //         eventCategory: null,

  //         eventSubCategory: null,

  //         evetClassification: null,

  //         eventCode: null,

  //         prepTime: 23,

  //         cleanupTime: 14,

  //         basePrice: 3030.0,

  //         complimentaryEventTypeId: null,

  //         minClient: null,

  //         maxClient: null,

  //         addOnEventTypeIds: [],

  //         complementoryEventTypeIds: [],

  //         isPricingByLocation: true,

  //         subSubServices: []
  //       },

  //       {
  //         id: 12,

  //         eventGroupId: 3,

  //         parentServiceId: 11,

  //         name: "neck & face waxing",

  //         duration: 42,

  //         description: "Neck and Face waxing desc",

  //         displayName: "Neck and Face waxing display",

  //         orgClientId: 1,

  //         isActive: true,

  //         createdOn: "2023-06-26T06:10:46.224+00:00",

  //         modifiedOn: null,

  //         createdBy: "Pilates.tuser1est@equinox.com",

  //         modifiedBy: null,

  //         eventServiceType: "REGULAR",

  //         remarks: null,

  //         instructions: "spa",

  //         eventCategory: null,

  //         eventSubCategory: null,

  //         evetClassification: null,

  //         eventCode: null,

  //         prepTime: 23,

  //         cleanupTime: 14,

  //         basePrice: 3030.0,

  //         complimentaryEventTypeId: null,

  //         minClient: null,

  //         maxClient: null,

  //         addOnEventTypeIds: [],

  //         complementoryEventTypeIds: [],

  //         isPricingByLocation: true,

  //         subSubServices: [
  //           {
  //             id: 13,

  //             eventGroupId: 3,

  //             parentServiceId: 12,

  //             name: "eye brow shaping",

  //             duration: 42,

  //             description: "Eye brow shaping desc",

  //             displayName: "Eye brow shaping display",

  //             orgClientId: 1,

  //             isActive: true,

  //             createdOn: "2023-06-26T06:14:38.892+00:00",

  //             modifiedOn: null,

  //             createdBy: "Pilates.tuser1est@equinox.com",

  //             modifiedBy: null,

  //             eventServiceType: "REGULAR",

  //             remarks: null,

  //             instructions: "spa",

  //             eventCategory: null,

  //             eventSubCategory: null,

  //             evetClassification: null,

  //             eventCode: null,

  //             prepTime: 23,

  //             cleanupTime: 14,

  //             basePrice: 3030.0,

  //             complimentaryEventTypeId: null,

  //             minClient: null,

  //             maxClient: null,

  //             addOnEventTypeIds: [],

  //             complementoryEventTypeIds: [],

  //             isPricingByLocation: true
  //           },

  //           {
  //             id: 14,

  //             eventGroupId: 3,

  //             parentServiceId: 12,

  //             name: "facial hair removal treatment",

  //             duration: 42,

  //             description: "Facial hair Removal Treatment",

  //             displayName: "Facial hair Removal Treatment",

  //             orgClientId: 1,

  //             isActive: true,

  //             createdOn: "2023-06-26T08:58:31.392+00:00",

  //             modifiedOn: null,

  //             createdBy: "Pilates.tuser1est@equinox.com",

  //             modifiedBy: null,

  //             eventServiceType: "REGULAR",

  //             remarks: null,

  //             instructions: "spa",

  //             eventCategory: null,

  //             eventSubCategory: null,

  //             evetClassification: null,

  //             eventCode: null,

  //             prepTime: 23,

  //             cleanupTime: 14,

  //             basePrice: 3030.0,

  //             complimentaryEventTypeId: null,

  //             minClient: null,

  //             maxClient: null,

  //             addOnEventTypeIds: [],

  //             complementoryEventTypeIds: [],

  //             isPricingByLocation: true
  //           }
  //         ]
  //       }
  //     ]
  //   },

  //   count: 1
  // };
});

export const addServicesData = createAsyncThunk("addServicesData", (data) => {
  return apiCall({
    url: SERVICES.addServices("event-service/event-type/saveAddonOrComplementory"),
    method: "POST",
    data
  }).then((response) => {
    return response;
  });
});

export const compleServicesData = createAsyncThunk("compleServicesData", (data) => {
  return apiCall({ url: SERVICES.compleServices("complementary"), method: "POST", data }).then((response) => {
    return response;
  });
});

export const { setServicesData, setServiceCurrentState } = services.actions;
export default services.reducer;
