import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { BOOKING_PENALTY_REPORT } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { clsBookingDetailsMock, penaltyOverRideReasonsMock } from "@redux/mockData/bookingPenaltyMock";

const initialState = {
  bookingDetails: { loading: false, data: {}, error: "" },
  penaltyReasons: { loading: false, data: [], error: "" },
  overRidePenaltyInfo: { loading: false, data: "", error: "" }
};

// BOOKING PENALITY REPORT
export const bookingPenaltyReport = createSlice({
  name: "bookingPenaltyReport",
  initialState,
  reducers: {
    clearBookingDetails: (state) => {
      state.bookingDetails = { loading: false, data: {}, error: "" };
    },
    clearOverRidePenalty: (state) => {
      state.overRidePenaltyInfo = { loading: false, data: "", error: "" };
    }
  },
  extraReducers: (builder) => {
    // FOR FETCHING CLASS BOOKING DETAILS
    builder.addCase(fetchClsBookingDetails.pending, (state) => {
      state.bookingDetails.loading = true;
      state.bookingDetails.data = {};
      state.bookingDetails.error = "";
    });
    builder.addCase(fetchClsBookingDetails.fulfilled, (state, action) => {
      state.bookingDetails.loading = false;
      state.bookingDetails.data = action.payload;
      state.bookingDetails.error = "";
    });
    builder.addCase(fetchClsBookingDetails.rejected, (state, action) => {
      state.bookingDetails.loading = false;
      state.bookingDetails.data = clsBookingDetailsMock; // LOADING MOCK FOR NOW
      state.bookingDetails.error = action.error.message;
    });
    // FOR OVERRIDING PENALTY
    builder.addCase(overRidePenalty.pending, (state) => {
      state.overRidePenaltyInfo.loading = true;
      state.overRidePenaltyInfo.data = "";
      state.overRidePenaltyInfo.error = "";
    });
    builder.addCase(overRidePenalty.fulfilled, (state, action) => {
      state.overRidePenaltyInfo.loading = false;
      state.overRidePenaltyInfo.data = action.payload;
      state.overRidePenaltyInfo.error = "";
    });
    builder.addCase(overRidePenalty.rejected, (state, action) => {
      state.overRidePenaltyInfo.loading = false;
      state.overRidePenaltyInfo.data = { Result: true };
      state.overRidePenaltyInfo.error = action.error.message;
    });
    // FOR FETCHING THE OVER RIDE PENALTY REASONS
    builder.addCase(fetchOvrPenaltyReasons.pending, (state) => {
      state.penaltyReasons.loading = true;
      state.penaltyReasons.data = [];
      state.penaltyReasons.error = "";
    });
    builder.addCase(fetchOvrPenaltyReasons.fulfilled, (state, action) => {
      state.penaltyReasons.loading = false;
      state.penaltyReasons.data = action.payload;
      state.penaltyReasons.error = "";
    });
    builder.addCase(fetchOvrPenaltyReasons.rejected, (state, action) => {
      state.penaltyReasons.loading = false;
      state.penaltyReasons.data = penaltyOverRideReasonsMock?.Result;
      state.penaltyReasons.error = action.error.message;
    });
  }
});

// FOR FETCHING CLASS BOOKING DETAILS
export const fetchClsBookingDetails = createAsyncThunk("bookingPenaltyReport/fetchClsBookingDetails", (payload) => {
  return apiCall({ url: BOOKING_PENALTY_REPORT.class_booking_details(payload), method: "GET" }).then(
    (response) => response
  );
});

// FOR OVERRIDING THE PENALTY FOR A USER
export const overRidePenalty = createAsyncThunk("bookingPenaltyReport/overRidePenalty", (payload) => {
  return apiCall({ url: BOOKING_PENALTY_REPORT.overRide_penalty(payload), method: "DELETE" }).then(
    (response) => response
  );
});

// FOR FETCHING THE OVER RIDE PENALTY REASONS DROPDOWN DATA
export const fetchOvrPenaltyReasons = createAsyncThunk("bookingPenaltyReport/fetchOvrPenaltyReasons", () => {
  return apiCall({ url: BOOKING_PENALTY_REPORT.overRide_peanlty_reasons(), method: "GET" }).then(
    (response) => response
  );
});

// FOR SEARCH BY MEMBER SEARCH OPERATIONS
export const searchByMember = createAsyncThunk("bookingPenaltyReport/searchByMember", (payload) => {
  return apiCall({ url: BOOKING_PENALTY_REPORT.search_by_member(payload), method: "GET" }).then((response) => response);
});

export const { clearBookingDetails, clearOverRidePenalty } = bookingPenaltyReport.actions;

export default bookingPenaltyReport.reducer;
