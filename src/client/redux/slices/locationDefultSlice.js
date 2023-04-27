import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { LOCATION_TAX } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  taxListing: { loading: false, data: [], error: "" }
};

// FOR FETCHING TAX
export const fetchLocationTaxApiCall = createAsyncThunk("locationDefultSlice/fetchLocationTaxApiCall", (payload) => {
  return apiCall({ url: LOCATION_TAX.fetch_location_tax(), method: "GET" }).then((response) => {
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
    }
  });

  export default locationDefultSlice.reducer;