import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { CUSTOMAVAIABLITY } from "@config/api-config";
import { getDateTime } from "@utils/date";
import map from "lodash.map";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

export const customAvaiablitySlice = createSlice({
  name: REDUX_KEYS.CUSTOM_AVAIABLITY,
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
    builder.addCase(customAvaiablityList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(customAvaiablityList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.successFlag;
      const data = map(action?.payload?.empCustomWorkingHours, (value, key) => {
        const days = getDateTime(value.effectiveStartDate, false) + "-" + getDateTime(value.effectiveEndDate, false);
        return {
          id: value.workinghoursId,
          fromDate: getDateTime(value.effectiveStartDate, true),
          toDate: getDateTime(value.effectiveEndDate, true),
          isDayOff: value?.isDayOff,
          days,
          startTime: value.startTime,
          endTime: value.endTime,
          note: value.note
        };
      });
      state.data = data;
      state.error = "";
    });
    builder.addCase(customAvaiablityList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(calanderNotesList.pending, (state) => {
      state.calanderLoading = true;
      state.calanderError = "";
      state.calanderSuccess = "";
      state.calanderData = [];
    });
    builder.addCase(calanderNotesList.fulfilled, (state, action) => {
      state.calanderLoading = false;
      state.calanderSuccess = "success";
      state.calanderData = action.payload[0]?.notes;
      state.calanderError = "";
    });
    builder.addCase(calanderNotesList.rejected, (state, action) => {
      state.calanderLoading = false;
      state.calanderSuccess = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.calanderError = ""; // action.error.message;
      state.calanderData = [];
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
  return apiCall({ url: CUSTOMAVAIABLITY.create(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateAvaiablity = createAsyncThunk("updateAvaiablity", (data) => {
  return apiCall({ url: CUSTOMAVAIABLITY.update(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const deleteAvaiablity = createAsyncThunk("deleteAvaiablity", (data) => {
  return apiCall({ url: CUSTOMAVAIABLITY.delete(data), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const customAvaiablityList = createAsyncThunk("customAvaiablityList", (data) => {
  return apiCall({ url: CUSTOMAVAIABLITY.customAvaiablityList(data), method: "GET" }).then((response) => response);
});

export const calanderNotesList = createAsyncThunk("calanderNotesList", (data) => {
  return apiCall({ url: CUSTOMAVAIABLITY.calanderNotesList(data), method: "GET" }).then((response) => response);
});

export const { registerAvaiablity, clearRegisterAvaiablity } = customAvaiablitySlice.actions;

export default customAvaiablitySlice.reducer;
