import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { USERS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  setData: { loading: false, success: "", data: [], error: "" },
  locations: []
};

// REGISTER MEMBER REDUCER
export const usersSlice = createSlice({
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
    setLocation: (state, action) => {
      console.log("✅ action from slice    ", action);

      state.setData.data = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(userList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(userList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(userList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createUser.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createUser.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(createUser.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(updateUser.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateUser.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(updateUser.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(deleteUser.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteUser.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.error = "";
    });
    builder.addCase(deleteUser.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(getRolesLocation.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.locations = [];
    });
    builder.addCase(getRolesLocation.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.locations = action.payload;
      state.error = "";
    });
    builder.addCase(getRolesLocation.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true };
      state.error = "";
      state.locations = [];
    });
  }
});

export const createUser = createAsyncThunk("createUser", (data) => {
  data.userId = Math.floor(Math.random() * (9999 - 0 + 1)) + 0;
  data.id = data.userId;
  return apiCall({ url: USERS.createUsers(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateUser = createAsyncThunk("updateUser", (data) => {
  return apiCall({ url: USERS.updateUser(data.userId), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteUser = createAsyncThunk("deleteUser", (id) => {
  return apiCall({ url: USERS.deleteUser(id), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const userList = createAsyncThunk("userList", (data) => {
  return apiCall({ url: USERS.usersList(data), method: "GET", data }).then((response) => response);
});

export const getRolesLocation = createAsyncThunk("getRolesLocation", (data) => {
  return apiCall({ url: "http://localhost:3000/userLocation", method: "GET", data }).then((response) => response);
});

export const { registerUser, clearRegisterUser, setLocation } = usersSlice.actions;

export default usersSlice.reducer;
