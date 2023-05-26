import { CLIENTLISTDETAILS, POSTCLIENTDETAILS } from "@config/api-config";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { apiCall } from "@config/http-config";

const initialState = {
  clientListing: { loading: false, data: [], error: "" },
  addClientListing: { loading: false, data: [], error: "" }
};

// FOR FETCHING client
export const fetchClientList = createAsyncThunk("addNewClientSlice/fetchClientList", () => {
  return apiCall({ url: CLIENTLISTDETAILS.fetchClientList(), method: "GET" }).then((response) => {
    return response;
  });
});
// FOR FETCHING client
export const fetchSearchClientList = createAsyncThunk("addNewClientSlice/fetchSearchClientList", (data) => {
  return apiCall({ url: CLIENTLISTDETAILS.fetchClientList(data), method: "GET" }).then((response) => {
    return response;
  });
});
// FOR FETCHING  pagination client
export const fetchPaginationClientList = createAsyncThunk(
  "addNewClientSlice/fetchPaginationClientList",
  (currentPage, search, pageSize) => {
    return apiCall({ url: CLIENTLISTDETAILS.fetchPageClientList(currentPage, search, pageSize), method: "GET" }).then(
      (response) => {
        return response;
      }
    );
  }
);

// FOR add new client
export const addNewClient = createAsyncThunk("addNewClientSlice/addNewClient", (payload) => {
  return apiCall({ url: POSTCLIENTDETAILS.postClientList(payload), method: "POST", data: payload }).then((response) => {
    return response;
  });
});

export const addNewClientSlice = createSlice({
  name: "addNewClientSlice",
  initialState,

  extraReducers: (builder) => {
    builder.addCase(addNewClient.pending, (state) => {
      state.addClientListing.loading = true;
      state.addClientListing.data = [];
      state.addClientListing.error = "";
    });
    builder.addCase(addNewClient.fulfilled, (state, action) => {
      state.addClientListing.loading = false;
      state.addClientListing.data = action.payload;
      state.addClientListing.error = "";
    });
    builder.addCase(addNewClient.rejected, (state, action) => {
      state.addClientListing.loading = false;
      state.addClientListing.error = action.error.message;
    });

    builder.addCase(fetchClientList.pending, (state) => {
      state.clientListing.loading = true;
      state.clientListing.data = [];
      state.clientListing.error = "";
    });
    builder.addCase(fetchClientList.fulfilled, (state, action) => {
      state.clientListing.loading = false;
      state.clientListing.data = action.payload;
      state.clientListing.error = "";
    });
    builder.addCase(fetchClientList.rejected, (state, action) => {
      state.clientListing.loading = false;
      state.clientListing.error = action.error.message;
    });
    builder.addCase(fetchSearchClientList.pending, (state) => {
      state.clientListing.loading = true;
      state.clientListing.data = [];
      state.clientListing.error = "";
    });
    builder.addCase(fetchSearchClientList.fulfilled, (state, action) => {
      state.clientListing.loading = false;
      state.clientListing.data = action.payload;
      state.clientListing.error = "";
    });
    builder.addCase(fetchSearchClientList.rejected, (state, action) => {
      state.clientListing.loading = false;
      state.clientListing.error = action.error.message;
    });
  }
});

export default addNewClientSlice.reducer;
