import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { SAMPLE_CRUD } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: [],
  createData: []
};

// REGISTER MEMBER REDUCER
export const userRolesData = createSlice({
  name: REDUX_KEYS.USER_ROLE_DATA,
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
    builder.addCase(getUserRolesData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(getUserRolesData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getUserRolesData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createUserRolesData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createUserRolesData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(createUserRolesData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(updateUserRolesData.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateUserRolesData.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(updateUserRolesData.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(deleteUserRole.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteUserRole.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(deleteUserRole.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
  }
});

export const getUserRolesData = createAsyncThunk("getRolesData", (data) => {
  if (data == null) {
    return apiCall({ url: `http://localhost:3000/rolesData`, method: "GET", data }).then((response) => {
      return response;
    });
  } else {
    return apiCall({ url: `http://localhost:3000/rolesData/?roleName_like=${data}`, method: "GET", data }).then((response) => {
      return response;
    });
  }
});

export const createUserRolesData = createAsyncThunk("createRolesData", (data) => {
  console.log(data, "shdhdhdh");
  return apiCall({ url: `http://localhost:3000/rolesData`, method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateUserRolesData = createAsyncThunk("updateRolesData", (data) => {
  return apiCall({ url: `http://localhost:3000/rolesData/${data.id}`, method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteUserRole = createAsyncThunk("deleteRole",(id) => {
  return apiCall({ url: `http://localhost:3000/rolesData/${id}`, method: "DELETE"}).then((response) => {
    console.log(response,"from delete");
    return response;
  });
})

export const { registerUser, clearRegisterUser } = userRolesData.actions;

export default userRolesData.reducer;
