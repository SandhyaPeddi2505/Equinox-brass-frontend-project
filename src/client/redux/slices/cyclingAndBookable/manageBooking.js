import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { CYCLING_AND_BOOKING } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { clubClassesMock } from "@redux/mockData/bookingPenaltyMock";
import { REDUX_KEYS } from "@config/app-config";
import { MANAGE_STUDIO_LAYOUT_MOCK, GET_USERS } from "@redux/mockData/updateEquipMock";
import qs from "query-string";

const initialState = {
  loading: false,
  classes: { loading: false, data: [], error: "" },
  reservation: { loading: false, data: {}, error: "" },
  standby: { loading: false, data: [], error: "" },
  waiting: { loading: false, data: [], error: "" },
  users: { loading: false, data: [], error: "" }
};

// UPDATE EQUIPMENT INFO REDUCER
export const manageBooking = createSlice({
  name: REDUX_KEYS.CYCLING_AND_BOOKING_MANAGE_BOOKING,
  initialState,
  reducers: {
    clearUsers: (state) => {
      state.users = { loading: false, data: [], error: "" };
    },
    clearLayout: (state) => {
      state.reservation = { loading: false, data: [], error: "" };
    }
  },
  extraReducers: (builder) => {
    // FOR FETCH CLASSES LISTING DATA
    builder.addCase(fetchClasses.pending, (state) => {
      state.classes.loading = true;
      state.classes.data = [];
      state.classes.error = "";
    });
    builder.addCase(fetchClasses.fulfilled, (state, action) => {
      state.classes.loading = false;
      state.classes.data = action.payload;
      state.classes.error = "";
    });
    builder.addCase(fetchClasses.rejected, (state, action) => {
      state.classes.loading = false;
      state.classes.data = clubClassesMock; // LOADING MOCK DATA FOR NOW
      state.classes.error = action.error.message;
    });

    // FOR FETCH RESERVATION DETAILS
    builder.addCase(fetchReservations.pending, (state) => {
      state.reservation.loading = true;
      state.reservation.data = {};
      state.reservation.error = "";
    });
    builder.addCase(fetchReservations.fulfilled, (state, action) => {
      state.reservation.loading = false;
      state.reservation.data = action.payload;
      state.reservation.error = "";
    });
    builder.addCase(fetchReservations.rejected, (state, action) => {
      state.reservation.loading = false;
      state.reservation.data = MANAGE_STUDIO_LAYOUT_MOCK; // LOADING MOCK DATA FOR NOW
      state.reservation.error = action.error.message;
    });

    // FOR FETCH STANBY LIST
    builder.addCase(fetchStandbyList.pending, (state) => {
      state.standby.loading = true;
      state.standby.data = [];
      state.standby.error = "";
    });
    builder.addCase(fetchStandbyList.fulfilled, (state, action) => {
      state.standby.loading = false;
      state.standby.data = action.payload;
      state.standby.error = "";
    });
    builder.addCase(fetchStandbyList.rejected, (state, action) => {
      state.standby.loading = false;
      state.standby.data = []; // LOADING MOCK DATA FOR NOW
      state.standby.error = action.error.message;
    });

    // FOR FETCH WAIT LIST
    builder.addCase(fetchWaitList.pending, (state) => {
      state.waiting.loading = true;
      state.waiting.data = [];
      state.waiting.error = "";
    });
    builder.addCase(fetchWaitList.fulfilled, (state, action) => {
      state.waiting.loading = false;
      state.waiting.data = action.payload;
      state.waiting.error = "";
    });
    builder.addCase(fetchWaitList.rejected, (state, action) => {
      state.waiting.loading = false;
      state.waiting.data = []; // LOADING MOCK DATA FOR NOW
      state.waiting.error = action.error.message;
    });

    // FOR FETCH USERS LIST
    builder.addCase(fetchUsers.pending, (state) => {
      state.users.loading = true;
      state.users.data = [];
      state.users.error = "";
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.users.loading = false;
      state.users.data = action.payload;
      state.users.error = "";
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.users.loading = false;
      state.users.data = GET_USERS; // LOADING MOCK DATA FOR NOW
      state.users.error = action.error.message;
    });

    // FOR BOOK MEMBER
    builder.addCase(bookMember.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(bookMember.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(bookMember.rejected, (state, action) => {
      state.loading = false;
    });

    // FOR MOVE MEMBER
    builder.addCase(moveMember.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(moveMember.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(moveMember.rejected, (state, action) => {
      state.loading = false;
    });

    // FOR CANCEL MEMBER RESERVATION
    builder.addCase(cancelReservation.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(cancelReservation.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(cancelReservation.rejected, (state, action) => {
      state.loading = false;
    });
  }
});

// FOR FETCHING CLASS DETAILS OF A CLUB API
export const fetchClasses = createAsyncThunk("updateEquipInfo/fetchClasses", ({ clubId, date }) => {
  return apiCall({ url: CYCLING_AND_BOOKING.club_wise_classes(clubId, date), method: "GET" }).then(
    (response) => response
  );
});

// FOR FETCHING RESERVATION DETAILS OF A CLASS API
export const fetchReservations = createAsyncThunk("updateEquipInfo/fetchReservations", ({ classId }) => {
  return apiCall({ url: CYCLING_AND_BOOKING.bike_reservation(classId), method: "GET" }).then((response) => response);
});

// FOR FETCHING STANDBY LIST DETAILS OF A CLASS API
export const fetchStandbyList = createAsyncThunk(
  "updateEquipInfo/fetchStandbyList",
  ({ classId, IsCycling, layoutId }) => {
    return apiCall({ url: CYCLING_AND_BOOKING.standby_lsit(classId, IsCycling, layoutId), method: "GET" }).then(
      (response) => response
    );
  }
);

// FOR FETCHING WAITLIST DETAILS OF A CLASS API
export const fetchWaitList = createAsyncThunk("updateEquipInfo/fetchWaitList", ({ classId }) => {
  return apiCall({ url: CYCLING_AND_BOOKING.waitlist(classId), method: "GET" }).then((response) => response);
});

// FOR FETCHING GET USERS ON SEARCH  API
export const fetchUsers = createAsyncThunk("updateEquipInfo/fetchUsers", ({ type, value, classId }) => {
  return apiCall({ url: CYCLING_AND_BOOKING.get_users(type, value, classId), method: "GET" }).then(
    (response) => response
  );
});

// FOR BOOK A MEMBER FOR THE CLASS
export const bookMember = createAsyncThunk("updateEquipInfo/bookMember", (payload) => {
  return apiCall({ url: CYCLING_AND_BOOKING.book_for_member(qs.stringify(payload)), method: "POST" }).then(
    (response) => response
  );
});

// FOR MOVE A MEMBER BETWEEN BIKES/BLOCK WITHIN THE CLASS
export const moveMember = createAsyncThunk("updateEquipInfo/moveMember", (payload) => {
  return apiCall({ url: CYCLING_AND_BOOKING.switch_member, method: "PUT", data: payload }).then((response) => response);
});

// FOR DELETE A CANCEL RESERVATION WITHIN THE CLASS
export const cancelReservation = createAsyncThunk("updateEquipInfo/cancelReservation", (payload) => {
  return apiCall({ url: CYCLING_AND_BOOKING.cancel_reservation, method: "DELETE", data: payload }).then(
    (response) => response
  );
});

// FOR MEMBER ATTENDANCE  WITHIN THE CLASS
export const toggleAttendance = createAsyncThunk("updateEquipInfo/toggleAttendance", (payload) => {
  return apiCall({ url: CYCLING_AND_BOOKING.toggle_attendance, method: "POST", data: payload }).then(
    (response) => response
  );
});

export const { clearUsers, clearLayout } = manageBooking.actions;

export default manageBooking.reducer;
