import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { UPDATE_EQUIPMENT_INFO } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { stuidoLayoutsMock, layoutInfoMock } from "@redux/mockData/updateEquipMock";

const initialState = {
  layoutListing: { loading: false, data: [], error: "" },
  layoutInfo: { loading: false, data: {}, error: "" },
  equipAvailability: { loading: false, data: {}, error: "" },
  reserveStatus: { loading: false, data: {}, errr: "" },
  reservationsInfo: { loading: false, data: [], error: "" }
};

// UPDATE EQUIPMENT INFO REDUCER
export const updateEquipInfo = createSlice({
  name: "updateEquipInfo",
  initialState,
  reducers: {
    clearEquipAvailData: (state) => {
      state.equipAvailability = { loading: false, data: {}, error: "" };
    },
    clearLayoutListing: (state) => {
      state.layoutListing = { loading: false, data: [], error: "" };
    },
    clearLayout: (state) => {
      state.layoutInfo = { loading: false, data: {}, error: "" };
    }
  },
  extraReducers: (builder) => {
    // FOR FETCHING STUDIOS LISTING DATA
    builder.addCase(fetchStudioLayoutsListing.pending, (state) => {
      state.layoutListing.loading = true;
      state.layoutListing.data = [];
      state.layoutInfo.data = {};
      state.layoutListing.error = "";
    });
    builder.addCase(fetchStudioLayoutsListing.fulfilled, (state, action) => {
      state.layoutListing.loading = false;
      state.layoutListing.data = action.payload;
      state.layoutListing.error = "";
    });
    builder.addCase(fetchStudioLayoutsListing.rejected, (state, action) => {
      state.layoutListing.loading = false;
      state.layoutListing.data = stuidoLayoutsMock; // LOADING MOCK FOR NOW
      state.layoutListing.error = action.error.message;
    });
    // FOR FETCHING LAYOUT INFORMATION DATA
    builder.addCase(fetchLayoutInfo.pending, (state) => {
      state.layoutInfo.loading = true;
      state.layoutInfo.data = {};
      state.layoutInfo.error = "";
    });
    builder.addCase(fetchLayoutInfo.fulfilled, (state, action) => {
      state.layoutInfo.loading = false;
      state.layoutInfo.data = action.payload;
      state.layoutInfo.error = "";
    });
    builder.addCase(fetchLayoutInfo.rejected, (state, action) => {
      state.layoutInfo.loading = false;
      state.layoutInfo.data = layoutInfoMock; // LOADING MOCK FOR NOW
      state.layoutInfo.error = action.error.message;
    });
    // FOR CHANGING THE EQUIPMENT AVAILABILITY
    builder.addCase(changeEquipAvailability.pending, (state) => {
      state.equipAvailability.loading = true;
      state.equipAvailability.data = {};
      state.equipAvailability.error = "";
    });
    builder.addCase(changeEquipAvailability.fulfilled, (state, action) => {
      state.equipAvailability.loading = false;
      state.equipAvailability.data = action.payload;
      state.equipAvailability.error = "";
    });
    builder.addCase(changeEquipAvailability.rejected, (state, action) => {
      state.equipAvailability.loading = false;
      state.equipAvailability.data = { isSuccess: true, ErrorMessage: "" };
      state.equipAvailability.error = action.error.message;
    });
    // FOR CHANGING THE EQUIPMENT RESERVE STATUS
    builder.addCase(reserveEquipStatus.pending, (state) => {
      state.reserveStatus.loading = true;
      state.reserveStatus.data = {};
      state.reserveStatus.errr = "";
    });
    builder.addCase(reserveEquipStatus.fulfilled, (state, action) => {
      state.reserveStatus.loading = false;
      state.reserveStatus.data = action.payload;
      state.reserveStatus.errr = "";
    });
    builder.addCase(reserveEquipStatus.rejected, (state, action) => {
      state.reserveStatus.loading = false;
      state.reserveStatus.data = {};
      state.reserveStatus.errr = action.error.message;
    });
    // FOR FETCHING THE RESERVATIONS INFO
    builder.addCase(getReservationsInfo.pending, (state, action) => {
      state.reservationsInfo.loading = true;
      state.reservationsInfo.data = [];
      state.reservationsInfo.errr = "";
    });
    builder.addCase(getReservationsInfo.fulfilled, (state, action) => {
      state.reservationsInfo.loading = false;
      state.reservationsInfo.data = action.payload;
      state.reservationsInfo.errr = "";
    });
    builder.addCase(getReservationsInfo.rejected, (state, action) => {
      state.reservationsInfo.loading = false;
      state.reservationsInfo.data = [];
      state.reservationsInfo.errr = action.error.message;
    });
  }
});

// FOR FETCHING STUDIO LISTING API
export const fetchStudioLayoutsListing = createAsyncThunk("updateEquipInfo/fetchStudioLayoutsListing", (facilityId) => {
  return apiCall({ url: UPDATE_EQUIPMENT_INFO.fetch_studio_layouts_listing(facilityId), method: "GET" }).then(
    (response) => response
  );
});

// FOR FETCHING LAYOUT EQUIPMENT INFORMATION
export const fetchLayoutInfo = createAsyncThunk("updateEquipInfo/fetchLayoutInfo", (facilityStudioLayoutId) => {
  return apiCall({ url: UPDATE_EQUIPMENT_INFO.fetch_layout_informaion(facilityStudioLayoutId), method: "GET" }).then(
    (response) => response
  );
});

// FOR CHANGING THE BIKE AVAILABILITY
export const changeEquipAvailability = createAsyncThunk("updateEquipInfo/changeEquipAvailability", (payload) => {
  return apiCall({ url: UPDATE_EQUIPMENT_INFO.change_equip_availability(payload), method: "POST" });
});

// FOR RESERVE EQUIPMENT STATUS this is for hotel reservation for now hard code the payload status always to false
export const reserveEquipStatus = createAsyncThunk("updateEquipInfo/reserveEquipStatus", (payload) => {
  return apiCall({ url: UPDATE_EQUIPMENT_INFO.equip_reserve_status(payload), method: "PUT" });
});

// FOR GETTING THE RESERVATIONS INFORMATION
export const getReservationsInfo = createAsyncThunk("updateEquipInfo/getReservationsInfo", (payload) => {
  return apiCall({ url: UPDATE_EQUIPMENT_INFO.show_reservations_info(payload), method: "GET" });
});

export const { clearEquipAvailData, clearLayout, clearLayoutListing } = updateEquipInfo.actions;

export default updateEquipInfo.reducer;
