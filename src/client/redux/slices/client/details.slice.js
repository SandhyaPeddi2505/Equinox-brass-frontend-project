import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { CLIENT } from "@config/api-config";
import { REDUX_KEYS } from "@config/app-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: {}
};

// REGISTER MEMBER REDUCER
export const clientDetails = createSlice({
  name: REDUX_KEYS.CLIENT_DETAILS,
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
      state.user = {};
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getClientDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
      state.data = {};
    });
    builder.addCase(getClientDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.error = "";
      state.data = action.payload;
    });
    builder.addCase(getClientDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = false; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = {};
    });
    builder.addCase(updateClientDetails.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = false;
      state.data = {};
    });
    builder.addCase(updateClientDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.success = true;
      state.error = "";
      state.data = action.payload;
    });
    builder.addCase(updateClientDetails.rejected, (state, action) => {
      state.loading = false;
      state.success = false; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = {};
    });
  }
});

export const getClientDetails = createAsyncThunk("getClientDetails", (id) => {
  // return apiCall({ url: `${CLIENT.getClientsData(id)}`, method: "GET"}).then((response) => response);
  return {
    "status": "Success",
    "data": {
        "clientId": 13,
        "prefix": null,
        "firstName": "Rasika",
        "lastName": "Patil",
        "middleName": null,
        "email": "gpkp@gmail.com",
        "gender": "female",
        "createdBy": "Pilates.tuser1est@equinox.com",
        "createdOn": "2023-05-29T06:23:26.083+00:00",
        "modifiedBy": null,
        "modifiedOn": "2023-05-29T11:08:21.850+00:00",
        "isActive": true,
        "lastVisited": null,
        "profileImage": null,
        "alternateEmail": "dfghj677@gmail.com",
        "alternatePhone": "9087654321",
        "phoneNo": "1234567890",
        "phoneNumberType": null,
        "status": null,
        "defaultLocation": "SOHO",
        "birthDate": "1998-05-29T06:23:26.083+00:00",
        "membershipData": null,
        "cardOnFile": [],
        "addressLine1": "New Yark street 1 ",
        "city": "Kohlapur",
        "state": "MH",
        "country": "India",
        "zip": "416010"
    }
}
});

export const updateClientDetails = createAsyncThunk("updateClientDetails", (data) => {
  const id = data.id;
  return apiCall({ url: `${CLIENT.updateClientData()}`, method: "PUT", data }).then((response) => response);
});

export const { registerUser, clearRegisterUser } = clientDetails.actions;

export default clientDetails.reducer;
