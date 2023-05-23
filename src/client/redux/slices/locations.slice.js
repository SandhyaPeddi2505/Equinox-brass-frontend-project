import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { LOCATIONS } from "@config/api-config";

const initialState = {
  loading: false,
  error: "",
  success: "",
  data: []
};

// LOCATIONS REDUCER
export const locationsSlice = createSlice({
  name: REDUX_KEYS.LOCATIONS,
  initialState,
  reducers: {
    getLocations: (state, { payload }) => {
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
    builder.addCase(locationsList.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(locationsList.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(locationsList.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(createLocation.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(createLocation.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(createLocation.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(updateLocation.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(updateLocation.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.data = [action.payload];
      state.error = "";
    });
    builder.addCase(updateLocation.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });
    builder.addCase(deleteLocation.pending, (state) => {
      state.loading = true;
      state.error = "";
      state.success = "";
      state.data = [];
    });
    builder.addCase(deleteLocation.fulfilled, (state, action) => {
      state.loading = false;
      state.success = "success";
      state.error = "";
    });
    builder.addCase(deleteLocation.rejected, (state, action) => {
      state.loading = false;
      state.success = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.error = ""; // action.error.message;
      state.data = [];
    });

    // country, state, city reducers
    builder.addCase(countryList.pending, (state) => {
      state.countryLoading = true;
      state.countryError = "";
      state.countrySuccess = "";
      state.countryData = [];
    });
    builder.addCase(countryList.fulfilled, (state, action) => {
      state.countryLoading = false;
      state.countrySuccess = "success";
      state.countryData = action.payload;
      state.countryError = "";
    });
    builder.addCase(countryList.rejected, (state, action) => {
      state.countryLoading = false;
      state.countrySuccess = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.countryError = ""; // action.error.message;
      state.countryData = [];
    });

    builder.addCase(stateList.pending, (state) => {
      state.stateLoading = true;
      state.stateError = "";
      state.stateSuccess = "";
      state.stateData = [];
    });
    builder.addCase(stateList.fulfilled, (state, action) => {
      state.stateLoading = false;
      state.stateSuccess = "success";
      state.stateData = action.payload;
      state.stateError = "";
    });
    builder.addCase(stateList.rejected, (state, action) => {
      state.stateLoading = false;
      state.stateSuccess = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.stateError = ""; // action.error.message;
      state.stateData = [];
    });

    builder.addCase(cityList.pending, (state) => {
      state.cityLoading = true;
      state.cityError = "";
      state.citySuccess = "";
      state.cityData = [];
    });
    builder.addCase(cityList.fulfilled, (state, action) => {
      state.cityLoading = false;
      state.citySuccess = "success";
      state.cityData = action.payload;
      state.cityError = "";
    });
    builder.addCase(cityList.rejected, (state, action) => {
      state.cityLoading = false;
      state.citySuccess = { IsSuccess: true }; // LOADING MOCK DATA FOR NOW;
      state.cityError = ""; // action.error.message;
      state.cityData = [];
    });
  }
});

export const { getLocations } = locationsSlice.actions;

export const createLocation = createAsyncThunk("createLocation", (data) => {
  // data.id = Math.floor(Math.random() * (9999 - 0 + 1)) + 0;
  return apiCall({ url: LOCATIONS.createLocation(), method: "POST", data }).then((response) => {
    return response;
  });
});

export const updateLocation = createAsyncThunk("updateLocation", (data) => {
  return apiCall({ url: LOCATIONS.updateLocation(data.id), method: "PUT", data }).then((response) => {
    return response;
  });
});

export const deleteLocation = createAsyncThunk("deleteLocation", (id) => {
  return apiCall({ url: LOCATIONS.deleteLocation(id), method: "DELETE" }).then((response) => {
    return response;
  });
});

export const locationsList = createAsyncThunk("locationsList", (data) => {
  return apiCall({ url: LOCATIONS.locationsList(data), method: "GET", data }).then((response) => {
    // if (response.data) {
    //   // console.log(response);
    //   response.data = response.data.map(({ locationId: id, ...rest }) => ({
    //     id,
    //     ...rest
    //   }));
    // }
    // return response.data;
    return response;
  });
});

export const countryList = createAsyncThunk("countryList", (data) => {
  return apiCall({ url: LOCATIONS.countryList(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const stateList = createAsyncThunk("stateList", (data) => {
  return apiCall({ url: LOCATIONS.stateList(data), method: "GET", data }).then((response) => {
    return response;
  });
});
export const cityList = createAsyncThunk("cityList", (data) => {
  return apiCall({ url: LOCATIONS.cityList(data), method: "GET", data }).then((response) => {
    return response;
  });
});

export const { registerUser, clearRegisterUser } = locationsSlice.actions;

export default locationsSlice.reducer;
