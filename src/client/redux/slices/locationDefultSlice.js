import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { LOCATION_TAX, LOCATION_DETAILS } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  taxListing: { loading: false, data: [], error: "" },
  LocationListing: { loading: false, data: [], error: "" },
  EditLocationListing: { loading: false, data: [], error: "" },
  EditLocationRowListing: { loading: false, data: [], error: "" },
};

// FOR FETCHING TAX
export const fetchLocationTax = createAsyncThunk("locationDefultSlice/fetchLocationTax", (payload) => {
  return apiCall({ url: LOCATION_TAX.fetch_location_tax(), method: "GET" }).then((response) => {
    return response;
  });
});
// FOR FETCHING Location Details
export const fetchLocationDetails = createAsyncThunk("locationDefultSlice/fetchLocationDetails", (payload) => {
  return apiCall({ url: LOCATION_DETAILS.fetch_location_details(), method: "GET" }).then((response) => {
    console.log('response',response.data);
    return response;
  });
});
// FOR Editing Location Details
export const editLocationDetails = createAsyncThunk("locationDefultSlice/editLocationDetails", (payload) => {
  return apiCall({ url: LOCATION_DETAILS.edit_location_details(payload), method: "POST" }).then((response) => {
    return response;
  });
});
// FOR Editing LocationBY ROW Details
export const editLocationRowDetails = createAsyncThunk("locationDefultSlice/editLocationRowDetails", (payload) => {
  return apiCall({ url: `${LOCATION_DETAILS.edit_location_row_details(payload)}`, method: "PUT", data: payload }).then((response) => {
    return response;

  });
});

export const locationDefultSlice = createSlice({
  name: "locationDefultSlice",
  initialState,

  extraReducers: (builder) => {
    // FOR FETCHING api call fun  DATA
    builder.addCase(fetchLocationTax.pending, (state) => {
      state.taxListing.loading = true;
      state.taxListing.data = [];
      state.taxListing.error = "";
    });
    builder.addCase(fetchLocationTax.fulfilled, (state, action) => {
      state.taxListing.loading = false;
      state.taxListing.data = action.payload;
      state.taxListing.error = "";
    });
    builder.addCase(fetchLocationTax.rejected, (state, action) => {
      state.taxListing.loading = false;
      state.taxListing.error = action.error.message;
    });
    builder.addCase(fetchLocationDetails.pending, (state) => {
      state.LocationListing.loading = true;
      state.LocationListing.data = [];
      state.LocationListing.error = "";
    });
    builder.addCase(fetchLocationDetails.fulfilled, (state, action) => {
      state.LocationListing.loading = false;
      state.LocationListing.data = action.payload;
      state.LocationListing.error = "";
    });
    builder.addCase(fetchLocationDetails.rejected, (state, action) => {
      state.LocationListing.loading = false;
      state.LocationListing.error = action.error.message;
    });
    builder.addCase(editLocationDetails.pending, (state) => {
      state.EditLocationRowListing.loading = true;
      state.EditLocationRowListing.data = [];
      state.EditLocationRowListing.error = "";
    });
    builder.addCase(editLocationDetails.fulfilled, (state, action) => {
      state.EditLocationListing.loading = false;
      state.EditLocationListing.data = action.payload;
      state.EditLocationListing.error = "";
    });
    builder.addCase(editLocationDetails.rejected, (state, action) => {
      state.EditLocationListing.loading = false;
      state.EditLocationListing.error = action.error.message;
    });
    builder.addCase(editLocationRowDetails.pending, (state) => {
      state.EditLocationRowListing.loading = true;
      state.EditLocationRowListing.data = [];
      state.EditLocationRowListing.error = "";
    });
    builder.addCase(editLocationRowDetails.fulfilled, (state, action) => {
      state.EditLocationRowListing.loading = false;
      state.EditLocationRowListing.data = action.payload;
      state.EditLocationRowListing.error = "";
    });
    builder.addCase(editLocationRowDetails.rejected, (state, action) => {
      state.EditLocationRowListing.loading = false;
      state.EditLocationRowListing.error = action.error.message;
    });
  }
});

export default locationDefultSlice.reducer;