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
  //     showInMemberApp: true,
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
  //         showInMemberApp: true,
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
  //         showInMemberApp: true,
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

  //             isPricingByLocation: true,
  //             showInMemberApp: true,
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

export const createServiceDetails = createAsyncThunk("createServiceDetails", (data) => {
  return apiCall({ url: SERVICEDETAILS.createServiceDetails(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateServiceDetails = createAsyncThunk("updateServiceDetails", (data) => {
  return apiCall({ url: SERVICEDETAILS.updateServiceDetails(), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteServiceDetails = createAsyncThunk("deleteServiceDetails", (id) => {
  return apiCall({ url: SERVICEDETAILS.deleteServiceDetails(id), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const { registerUser, clearRegisterUser } = serviceGroupDetails.actions;

export default serviceGroupDetails.reducer;
