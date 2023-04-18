import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { EVENTTYPEEAPI } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  typeListing: { loading: false, data: [], error: "" },
  idListing: { loading: false, data: [], error: "" },
  addTypeListing: { loading: false, data: [], error: "" },
  editTypeListing: { loading: false, data: [], error: "" },
  deleteTypeListing: { loading: false, data: [], error: "" }
};

// FOR FETCHING TYPES
export const fetchTypeDeteailsApiCall = createAsyncThunk("eventTypeSlice/fetchTypeDeteailsApiCall", (payload) => {
  return apiCall({ url: EVENTTYPEEAPI.fetch_types(payload), method: "GET" }).then((response) => {
    return response;
  });
});

// FOR ADDING THE TYPES
export const addTypeDeteailsApiCall = createAsyncThunk("eventTypeSlice/addTypeDeteailsApiCall", (payload) => {
  return apiCall({ url: `${EVENTTYPEEAPI.post_types()}`, method: "POST", data: payload });
});

//FOR EDITING THE Types
export const editTypeDeteailsApiCall = createAsyncThunk("eventTypeSlice/editTypeDeteailsApiCall", (payload) => {
  console.log(payload);
  return apiCall({ url: `${EVENTTYPEEAPI.edit_types_by_id(payload.id)}`, method: "PUT", data: payload });
});
//FOR FETCH BY ID THE Types
export const fetchByIdTypeDeteailsApiCall = createAsyncThunk("eventTypeSlice/fetchByIdTypeDeteailsApiCall", (id) => {
  console.log('id',id);
  return apiCall({ url: `${EVENTTYPEEAPI.edit_types_by_id(id)}`, method: "GET" }).then((response) => {
    return response;
  });
});

//FOR delete THE EVENT
export const deleteTypeDeteailsApiCall = createAsyncThunk("eventTypeSlice/deleteTypeDeteailsApiCall", (payload) => {
  console.log("payload", payload);
  return apiCall({ url: `${EVENTTYPEEAPI.delete_types_by_id(payload)}`, method: "DELETE", data: payload });
});

export const eventTypeSlice = createSlice({
  name: "eventTypeSlice",
  initialState,

  extraReducers: (builder) => {
    // FOR FETCHING api call fun  DATA
    builder.addCase(fetchTypeDeteailsApiCall.pending, (state) => {
      state.typeListing.loading = true;
      state.typeListing.data = [];
      state.typeListing.error = "";
    });
    builder.addCase(fetchTypeDeteailsApiCall.fulfilled, (state, action) => {
      state.typeListing.loading = false;
      state.typeListing.data = action.payload;
      state.typeListing.error = "";
    });
    builder.addCase(fetchTypeDeteailsApiCall.rejected, (state, action) => {
      state.typeListing.loading = false;
      state.typeListing.error = action.error.message;
    });
    // FOR FETCHING api call BY ID fun  DATA
    builder.addCase(fetchByIdTypeDeteailsApiCall.pending, (state) => {
      state.idListing.loading = true;
      state.idListing.data = [];
      state.idListing.error = "";
    });
    builder.addCase(fetchByIdTypeDeteailsApiCall.fulfilled, (state, action) => {
      state.idListing.loading = false;
      state.idListing.data = action.payload;
      state.idListing.error = "";
    });
    builder.addCase(fetchByIdTypeDeteailsApiCall.rejected, (state, action) => {
      state.idListing.loading = false;
      state.idListing.error = action.error.message;
    });
    //adding the Types
    builder.addCase(addTypeDeteailsApiCall.pending, (state) => {
      state.addTypeListing.loading = true;
      state.addTypeListing.data = [];
      state.addTypeListing.error = "";
    });
    builder.addCase(addTypeDeteailsApiCall.fulfilled, (state, action) => {
      state.addTypeListing.loading = false;
      state.addTypeListing.data = action.payload;
      state.addTypeListing.error = "";
    });
    builder.addCase(addTypeDeteailsApiCall.rejected, (state, action) => {
      state.addTypeListing.loading = false;
      state.addTypeListing.error = action.error.message;
    });

    //ediing the types
    builder.addCase(editTypeDeteailsApiCall.pending, (state) => {
      state.editTypeListing.loading = true;
      state.editTypeListing.data = [];
      state.editTypeListing.error = "";
    });
    builder.addCase(editTypeDeteailsApiCall.fulfilled, (state, action) => {
      state.editTypeListing.loading = false;
      state.editTypeListing.data = action.payload;
      state.editTypeListing.error = "";
    });
    builder.addCase(editTypeDeteailsApiCall.rejected, (state, action) => {
      state.editTypeListing.loading = false;
      state.editTypeListing.error = action.error.message;
    });
    //delete the types
    builder.addCase(deleteTypeDeteailsApiCall.pending, (state) => {
      state.deleteTypeListing.loading = true;
      state.deleteTypeListing.data = [];
      state.deleteTypeListing.error = "";
    });
    builder.addCase(deleteTypeDeteailsApiCall.fulfilled, (state, action) => {
      state.deleteTypeListing.loading = false;
      state.deleteTypeListing.data = action.payload;
      state.deleteTypeListing.error = "";
    });
    builder.addCase(deleteTypeDeteailsApiCall.rejected, (state, action) => {
      state.deleteTypeListing.loading = false;
      state.deleteTypeListing.error = action.error.message;
    });
  }
});

export default eventTypeSlice.reducer;
