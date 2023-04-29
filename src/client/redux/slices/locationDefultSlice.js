import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { LOCATION_TAX, LOCATION_DETAILS} from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  taxListing: { loading: false, data: [], error: "" },
  LocationListing: { loading: false, data: [], error: "" },
  EditLocationListing: { loading: false, data: [], error: "" },
};

// FOR FETCHING TAX
export const fetchLocationTaxApiCall = createAsyncThunk("locationDefultSlice/fetchLocationTaxApiCall", (payload) => {
  return apiCall({ url: LOCATION_TAX.fetch_location_tax(), method: "GET" }).then((response) => {
    return response;
  });
});
// FOR FETCHING Location Details
export const fetchLocationDetailsApiCall = createAsyncThunk("locationDefultSlice/fetchLocationDetailsApiCall", (payload) => {
  return apiCall({ url: LOCATION_DETAILS.fetch_location_details(), method: "GET" }).then((response) => {
    return response;
  });
});
// FOR Editing Location Details
export const editLocationDetailsApiCall = createAsyncThunk("locationDefultSlice/editLocationDetailsApiCall", (payload) => {
  return apiCall({ url: LOCATION_DETAILS.edit_location_details(payload), method: "POST" }).then((response) => {
    return response;
  });
});

export const locationDefultSlice = createSlice({
    name: "locationDefultSlice",
    initialState,
  
    extraReducers: (builder) => {
      // FOR FETCHING api call fun  DATA
      builder.addCase(fetchLocationTaxApiCall.pending, (state) => {
        state.taxListing.loading = true;
        state.taxListing.data = [];
        state.taxListing.error = "";
      });
      builder.addCase(fetchLocationTaxApiCall.fulfilled, (state, action) => {
        state.taxListing.loading = false;
        state.taxListing.data = action.payload;
        state.taxListing.error = "";
      });
      builder.addCase(fetchLocationTaxApiCall.rejected, (state, action) => {
        state.taxListing.loading = false;
        state.taxListing.error = action.error.message;
      });
      builder.addCase(fetchLocationDetailsApiCall.pending, (state) => {
        state.LocationListing.loading = true;
        state.LocationListing.data = [];
        state.LocationListing.error = "";
      });
      builder.addCase(fetchLocationDetailsApiCall.fulfilled, (state, action) => {
        state.LocationListing.loading = false;
        state.LocationListing.data = action.payload;
        state.LocationListing.error = "";
      });
      builder.addCase(fetchLocationDetailsApiCall.rejected, (state, action) => {
        state.LocationListing.loading = false;
        state.LocationListing.error = action.error.message;
      });
      builder.addCase(editLocationDetailsApiCall.pending, (state) => {
        state.EditLocationListing.loading = true;
        state.EditLocationListing.data = [];
        state.EditLocationListing.error = "";
      });
      builder.addCase(editLocationDetailsApiCall.fulfilled, (state, action) => {
        state.EditLocationListing.loading = false;
        state.EditLocationListing.data = action.payload;
        state.EditLocationListing.error = "";
      });
      builder.addCase(editLocationDetailsApiCall.rejected, (state, action) => {
        state.EditLocationListing.loading = false;
        state.EditLocationListing.error = action.error.message;
      });
    }
  });

  export default locationDefultSlice.reducer;