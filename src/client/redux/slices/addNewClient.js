import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { LOCATION_DETAILS } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  clientListing: { loading: false, data: [], error: "" },
};


// FOR add new client
export const addNewClient = createAsyncThunk("locationDefultSlice/addNewClient", (payload) => {
  return apiCall({ url: LOCATION_DETAILS.edit_location_details(payload), method: "POST" }).then((response) => {
    return response;
  });
});

export const addNewClientSlice = createSlice({
  name: "addNewClientSlice",
  initialState,

  extraReducers: (builder) => {

    builder.addCase(addNewClient.pending, (state) => {
      state.clientListing.loading = true;
      state.clientListing.data = [];
      state.clientListing.error = "";
    });
    builder.addCase(addNewClient.fulfilled, (state, action) => {
      state.clientListing.loading = false;
      state.clientListing.data = action.payload;
      state.clientListing.error = "";
    });
    builder.addCase(addNewClient.rejected, (state, action) => {
      state.clientListing.loading = false;
      state.clientListing.error = action.error.message;
    });
  }
});

export default addNewClientSlice.reducer;