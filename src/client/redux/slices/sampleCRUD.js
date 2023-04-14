import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SAMPLE_CRUD } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

// REGISTER MEMBER REDUCER
export const sampleCRUD = createSlice({
  name: REDUX_KEYS.SAMPLE_CRUD,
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
    builder.addCase(getListData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getListData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getListData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createMemberData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createMemberData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(createMemberData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(deleteMemberData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteMemberData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(deleteMemberData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const createMemberData = createAsyncThunk("createData", (data) => {
  return apiCall({ url: SAMPLE_CRUD.getListData(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateMemberData = createAsyncThunk("updateData", (data) => {
  const id = data.id;
  return apiCall({ url: SAMPLE_CRUD.getListData() + "/" + id, method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteMemberData = createAsyncThunk("deleteData", (id) => {
  return apiCall({ url: SAMPLE_CRUD.getListData() + "/" + id, method: "DELETE" }).then((response) => {
    return response;
  });
});

export const getListData = createAsyncThunk("getListData", (data) => {
  return apiCall({ url: SAMPLE_CRUD.getListData(data), method: "GET", data }).then((response) => response);
});

export const { registerUser, clearRegisterUser } = sampleCRUD.actions;

export default sampleCRUD.reducer;
