import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { STANDARDAVAIABLITY } from "@config/api-config";
import { getDateTime } from "@utils/date";


const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

export const standardAvailablitySlice = createSlice({
  name: REDUX_KEYS.STANDARD_AVAIABLITY,
  initialState,
  reducers: {
    registerAvaiablity: (state, { payload }) => {
      state.data = { ...payload.data };
      payload.callBack();
    },
    clearRegisterAvaiablity: (state) => {
      state.loading = false;
      state.success = { IsSuccess: false }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(standardvaiablityList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(standardvaiablityList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(standardvaiablityList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createAvaiablity.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createAvaiablity.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(createAvaiablity.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(updateAvaiablity.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateAvaiablity.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(updateAvaiablity.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(deleteAvaiablity.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteAvaiablity.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.error = "";
    });
    builder.addCase(deleteAvaiablity.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const createAvaiablity = createAsyncThunk("createAvaiablity", (data) => {
  return apiCall({ url: STANDARDAVAIABLITY.create(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateAvaiablity = createAsyncThunk("updateAvaiablity", (data) => {
  return apiCall({ url: STANDARDAVAIABLITY.update(data.avaiablity.id), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteAvaiablity = createAsyncThunk("deleteAvaiablity", (id) => {
  return apiCall({ url: STANDARDAVAIABLITY.delete(id), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const standardvaiablityList = createAsyncThunk("standardvaiablityList", (data) => {
  return apiCall({ url: STANDARDAVAIABLITY.standardAvaiablityList(data.locationId), method: "GET" }).then(
    (response) => response
  );
});

export const { registerAvaiablity, clearRegisterAvaiablity } = standardAvailablitySlice.actions;

export default standardAvailablitySlice.reducer;
