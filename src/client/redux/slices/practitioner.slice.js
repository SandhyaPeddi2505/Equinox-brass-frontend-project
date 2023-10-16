import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { PRACTITIONER } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  memberInfo: { loading: false, data: [], error: "" }
};

export const practitioner = createSlice({
  name: "practitioner",
  initialState,
  reducers: {
    registerUser: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterUser: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPractitionersAvailability.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(fetchPractitionersAvailability.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(fetchPractitionersAvailability.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = action.error.message;
      state.data = [];
    });
  }
});

export const fetchPractitionersAvailability = createAsyncThunk("practitionerAvailabilities", (payload) => {
  return apiCall({ url: PRACTITIONER.fetch_practitioner_slots(payload), method: "GET" }).then((response) => response);
});

export default practitioner.reducer;
