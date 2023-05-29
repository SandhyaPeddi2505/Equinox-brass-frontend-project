import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  setRole: { loading: false, success: "", data: [], error: "" }
};

// REGISTER MEMBER REDUCER
export const usersRolesSlice = createSlice({
  name: REDUX_KEYS.USERS,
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
    },
    setRoles: (state, action) => {
      state.setRole.data = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getRoles.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getRoles.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getRoles.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.data = [];
    });
  }
});

export const getRoles = createAsyncThunk("getRoles", (data) => {
  return apiCall({ url: "http://localhost:3000/userLocationRoles", method: "GET", data }).then((response) => response);
});

export const { registerUser, clearRegisterUser, setRoles } = usersRolesSlice.actions;

export default usersRolesSlice.reducer;
