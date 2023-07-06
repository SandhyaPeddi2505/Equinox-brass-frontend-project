import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { EVENTAPI } from "@config/api-config";
import { RESOURCEAPI } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  eventListing: { loading: false, data: [], error: "" },
  addListing: { loading: false, data: [], error: "" },
  editListing: { loading: false, data: [], error: "" },
  resourceListing: { loading: false, data: [], error: "" },
};

// FOR FETCHING EVENTS
export const fetchEventDeteailsThunk = createAsyncThunk("calendarSlice/fetchEventDeteailsThunk", () => {
  //action name
  return apiCall({ url: EVENTAPI.fetch_events(), method: "GET" }).then((response) => {
    return response;
  });
});
// FOR FETCHING RESOURCES
export const fetchResourceDeteailsThunk = createAsyncThunk("calendarSlice/fetchResourceDeteailsThunk", () => {
  //action name
  return apiCall({ url: RESOURCEAPI.fetch_resource(), method: "GET" }).then((response) => {
    return response;
  });
});

// FOR ADDING THE EVENTS
export const addEventDeteailsThunk = createAsyncThunk("calendarSlice/addEventDeteailsThunk", (payload) => {
  return apiCall({ url: `${EVENTAPI.post_events()}`, method: "POST", data: payload });
});

//FOR EDITING THE EVENT
export const editEventDeteailsThunk = createAsyncThunk("calendarSlice/editEventDeteailsThunk", (payload) => {
  return apiCall({ url:`${EVENTAPI.edit_by_id_events(payload)}`, method: "PUT" ,data: payload });
});
//FOR delete THE EVENT
export const deleteEventDeteailsThunk = createAsyncThunk("calendarSlice/editEventDeteailsThunk", (payload) => {
  return apiCall({ url:`${EVENTAPI.delete_by_id_events(payload)}`, method: "DELETE" ,data: payload });
});

// UPDATE EQUIPMENT INFO REDUCER
export const calendarSlice = createSlice({
  name: "calendarSlice",
  initialState,

  extraReducers: (builder) => {
    // FOR FETCHING api call fun  DATA
    builder.addCase(fetchEventDeteailsThunk.pending, (state) => {
      state.eventListing.loading = true;
      state.eventListing.data = [];
      state.eventListing.error = "";
    });
    builder.addCase(fetchEventDeteailsThunk.fulfilled, (state, action) => {
      state.eventListing.loading = false;
      state.eventListing.data = action.payload;
      state.eventListing.error = "";
    });
    builder.addCase(fetchEventDeteailsThunk.rejected, (state, action) => {
      state.eventListing.loading = false;
      state.eventListing.error = action.error.message;
    });

    builder.addCase(addEventDeteailsThunk.pending, (state) => {
        state.addListing.loading = true;
        state.addListing.data = [];
        state.addListing.error = "";
    });
    builder.addCase(addEventDeteailsThunk.fulfilled, (state, action) => {
        state.addListing.loading = false;
        state.addListing.data = action.payload;
        state.addListing.error = "";
    });
    builder.addCase(addEventDeteailsThunk.rejected, (state, action) => {
        state.addListing.loading = false;
        state.addListing.error = action.error.message;
    });
    builder.addCase(editEventDeteailsThunk.pending, (state) => {
        state.editListing.loading = true;
        state.editListing.data = [];
        state.editListing.error = "";
    });
    builder.addCase(editEventDeteailsThunk.fulfilled, (state, action) => {
        state.editListing.loading = false;
        state.editListing.data = action.payload;
        state.editListing.error = "";
    });
    builder.addCase(editEventDeteailsThunk.rejected, (state, action) => {
        state.editListing.loading = false;
        state.editListing.error = action.error.message;
    });
    builder.addCase(fetchResourceDeteailsThunk.pending, (state) => {
        state.resourceListing.loading = true;
        state.resourceListing.data = [];
        state.resourceListing.error = "";
    });
    builder.addCase(fetchResourceDeteailsThunk.fulfilled, (state, action) => {
        state.resourceListing.loading = false;
        state.resourceListing.data = action.payload;
        state.resourceListing.error = "";
    });
    builder.addCase(fetchResourceDeteailsThunk.rejected, (state, action) => {
        state.resourceListing.loading = false;
        state.resourceListing.error = action.error.message;
    });
  }
});

export default calendarSlice.reducer;
