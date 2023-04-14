import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { STUDIO_LAYOUT } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { layoutTypes } from "@redux/mockData/studiolayoutsMock";

const initialState = {
  layoutTypes: { loading: false, data: [], error: "" }
};

// UPDATE EQUIPMENT INFO REDUCER
export const studioLayoutTypes = createSlice({
  name: "studioLayoutTypes",
  initialState,
  extraReducers: (builder) => {
    // FOR FETCHING STUDIOS LISTING DATA
    builder.addCase(fetchLayoutTypes.pending, (state) => {
      state.layoutTypes.loading = true;
      state.layoutTypes.data = [];
      state.layoutTypes.error = "";
    });
    builder.addCase(fetchLayoutTypes.fulfilled, (state, action) => {
      state.layoutTypes.loading = false;
      state.layoutTypes.data = action.payload;
      state.layoutTypes.error = "";
    });
    builder.addCase(fetchLayoutTypes.rejected, (state, action) => {
      state.layoutTypes.loading = false;
      state.layoutTypes.data = layoutTypes; // LOADING MOCK FOR NOW
      state.layoutTypes.error = action.error.message;
    });
  }
});

// FOR FETCHING LAYOUT TYPES
export const fetchLayoutTypes = createAsyncThunk("studioLayoutTypes/fetchLayoutTypes", () => {
  return apiCall({ url: STUDIO_LAYOUT.fetch_studio_layout_types(), method: "GET" }).then((response) => response);
});

export default studioLayoutTypes.reducer;
