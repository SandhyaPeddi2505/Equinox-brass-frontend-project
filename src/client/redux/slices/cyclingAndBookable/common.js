import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { CYCLING_AND_BOOKING } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { CLUBS } from "@redux/mockData/clubs";

const initialState = {
  loading: false,
  clubs: [],
  error: ""
};

// UPDATE EQUIPMENT INFO REDUCER
export const cyclingAndBookableCommon = createSlice({
  name: REDUX_KEYS.CYCLING_AND_BOOKING_COMMON,
  initialState,
  extraReducers: (builder) => {
    // FOR FETCH CLUBS LISTING DATA
    builder.addCase(fetchClubs.pending, (state) => {
      state.loading = true;
      state.clubs = [];
      state.error = "";
    });
    builder.addCase(fetchClubs.fulfilled, (state, action) => {
      state.loading = false;
      state.clubs = action.payload;
      state.error = "";
    });
    builder.addCase(fetchClubs.rejected, (state, action) => {
      state.loading = false;
      state.clubs = CLUBS.filter((el) => el.WebRegion).sort((a, b) =>
        a.NameWeb !== b.NameWeb ? (a.NameWeb < b.NameWeb ? -1 : 1) : 0
      ); // LOADING MOCK DATA FOR NOW
      state.error = action.error.message;
    });
  }
});

// FOR FETCHING CLUBS LISTING API
export const fetchClubs = createAsyncThunk(`${REDUX_KEYS.CYCLING_AND_BOOKING_COMMON}/fetchClubs`, () => {
  return apiCall({ url: CYCLING_AND_BOOKING.clubs, method: "GET" }).then((response) => response);
});

export default cyclingAndBookableCommon.reducer;
