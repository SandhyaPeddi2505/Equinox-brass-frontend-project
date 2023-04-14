import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SAMPLE_CRUD } from "@config/api-config";

const initialState = {
  detailsById: {
    loading: false,
    data: [],
    error: ""
  }
};

export const getDetailsById = createAsyncThunk("get/detailsById", async (payload) => {
  return apiCall({ url: SAMPLE_CRUD.getListData() + "/" + payload, method: "GET" }).then((response) => {
    return response;
  });
});

export const getByIdAllDetails = createSlice({
  name: REDUX_KEYS.SAMPLE_CRUD,
  initialState,

  extraReducers: (builder) => {
    builder.addCase(getDetailsById.pending, (state) => {
      state.detailsById.loading = true;

      state.detailsById.data = [];

      state.detailsById.error = "";
    });

    builder.addCase(getDetailsById.fulfilled, (state, action) => {
      state.detailsById.loading = false;

      state.detailsById.data = action.payload;

      state.detailsById.error = "";
    });

    builder.addCase(getDetailsById.rejected, (state, action) => {
      state.detailsById.loading = false;

      state.detailsById.data = [];

      state.detailsById.error = action.error.message;
    });
  }
});

export default getByIdAllDetails.reducer;
