import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { SEARCH_INFO } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { memberInfoData, BookingInfoMock } from "@redux/mockData/searchInfoMock";
import { TimeZones } from "@config/app-config";

const initialState = {
  loading: false,
  memberInfo: { loading: false, data: {}, error: "" },
  bookingInfo: { loading: false, data: [], error: "" },
  userPreferences: { loading: false, error: "", success: "" },
  genderMale: { loading: false, error: "", success: "" },
  genderFemale: { loading: false, error: "", success: "" },
  timeZoneInfo: { loading: false, error: "", success: "" },
  connectedCode: { loading: false, error: "", success: "" }
};

export const searchInfo = createSlice({
  name: "searchInfo",
  initialState,
  extraReducers: (builder) => {
    // FOR FETCHING MEMBER INFO
    builder.addCase(fetchMemberInfo.pending, (state) => {
      state.memberInfo.loading = true;
      state.memberInfo.data = {};
      state.memberInfo.error = "";
    });
    builder.addCase(fetchMemberInfo.fulfilled, (state, action) => {
      state.memberInfo.loading = false;
      state.memberInfo.data = action.payload;
      state.memberInfo.error = "";
    });
    builder.addCase(fetchMemberInfo.rejected, (state, action) => {
      state.memberInfo.loading = false;
      state.memberInfo.data = memberInfoData; // LOADING MOCK FOR NOW
      state.memberInfo.error = action.error.message;
    });
    // FOR BOOKING REPORT
    builder.addCase(fetchbookingInfo.pending, (state) => {
      state.bookingInfo.loading = true;
      state.bookingInfo.data = [];
      state.bookingInfo.error = "";
    });
    builder.addCase(fetchbookingInfo.fulfilled, (state, action) => {
      state.bookingInfo.loading = false;
      state.bookingInfo.data = action.payload;
      state.bookingInfo.error = "";
    });
    builder.addCase(fetchbookingInfo.rejected, (state, action) => {
      state.bookingInfo.loading = false;
      state.bookingInfo.data = BookingInfoMock; // LOADING MOCK DATA FOR NOW
      state.bookingInfo.error = action.error.message;
    });
    // FOR PUTTING USER PREFERENCES
    builder.addCase(updateUserPreferences.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateUserPreferences.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(updateUserPreferences.rejected, (state, action) => {
      const object = {};
      action.payload.values.forEach(function (value, key) {
        object[key] = value;
      });
      state.loading = false;
      const update = {};
      if (object["preferences[0][userPreferenceTypeId"] === "41") {
        update.Preferred30MinPackSize = object["preferences[0][preferenceValue]"];
        update.Preferred60MinPackSize = object["preferences[1][preferenceValue]"];
        update.IsAutoPurchase = !(
          object["preferences[0][preferenceValue]"] === "0" && object["preferences[1][preferenceValue]"] === "0"
        );
      }

      if (object["preferences[0][userPreferenceTypeId"] === "56") {
        update.PrivatePackSize = object["preferences[0][preferenceValue]"];
        update.DuetPackSize = object["preferences[1][preferenceValue]"];
        update.SemiPrivatePackSize = object["preferences[2][preferenceValue]"];
      }

      if (object["preferences[0][userPreferenceTypeId"] === "36") {
        update.PtSessionConfirmations = object["preferences[0][preferenceValue]"] === "true";
      }

      if (object["preferences[0][userPreferenceTypeId"] === "61") {
        update.PilatesReminders = object["preferences[0][preferenceValue]"] === "true";
      }

      if (object["preferences[0][userPreferenceTypeId"] === "62") {
        update.PilatesInventory = object["preferences[0][preferenceValue]"] === "true";
      }
      state.memberInfo = {
        ...state.memberInfo,
        data: {
          ...state.memberInfo.data,
          Member: {
            ...state.memberInfo.data.Member,
            ...update
          }
        }
      };
    });
    // FOR UPDATE GENDER PREFERENCES
    builder.addCase(updateGender.pending, (state) => {
      state.genderMale.loading = true;
      state.loading = true;
    });
    builder.addCase(updateGender.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(updateGender.rejected, (state, action) => {
      state.loading = false;
      state.memberInfo = {
        ...state.memberInfo,
        data: {
          ...state.memberInfo.data,
          User: {
            ...state.memberInfo.data.User,
            Gender: action.payload.values.gender
          }
        }
      };
    });

    // FOR UPDATE TIMEZONE PREFERENCES
    builder.addCase(updateTimezone.pending, (state) => {
      state.genderMale.loading = true;
      state.loading = true;
    });
    builder.addCase(updateTimezone.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(updateTimezone.rejected, (state, action) => {
      state.loading = false;
      state.memberInfo = {
        ...state.memberInfo,
        data: {
          ...state.memberInfo.data,
          User: {
            ...state.memberInfo.data.User,
            TimeZone: action.payload.values.zone
          }
        }
      };
    });

    // FOR UPDATE BILLING PREFERENCES
    builder.addCase(updateBilling.pending, (state) => {
      state.genderMale.loading = true;
      state.loading = true;
    });
    builder.addCase(updateBilling.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(updateBilling.rejected, (state, action) => {
      state.loading = false;
      state.memberInfo = {
        ...state.memberInfo,
        data: {
          ...state.memberInfo.data,
          User: {
            ...state.memberInfo.data.User,
            BillingOptPut: action.payload.values.value
          }
        }
      };
    });

    // FOR FETCHING TIME ZONE DATA
    builder.addCase(fetchTimeZones.pending, (state) => {
      state.timeZoneInfo.loading = true;
      state.timeZoneInfo.data = {};
      state.timeZoneInfo.error = "";
    });
    builder.addCase(fetchTimeZones.fulfilled, (state, action) => {
      state.timeZoneInfo.loading = false;
      state.timeZoneInfo.data = action.payload;
      state.timeZoneInfo.error = "";
    });
    builder.addCase(fetchTimeZones.rejected, (state, action) => {
      state.timeZoneInfo.loading = false;
      state.timeZoneInfo.data = TimeZones; // LOADING MOCK FOR NOW
      state.timeZoneInfo.error = action.error.message;
    });
    // FOR DELETING EXISTING CONNECTED CODE & PIN
    builder.addCase(fetchCodePin.pending, (state) => {
      state.connectedCode.loading = true;
      state.connectedCode.data = {};
      state.connectedCode.error = "";
    });
    builder.addCase(fetchCodePin.fulfilled, (state, action) => {
      state.connectedCode.loading = false;
      state.connectedCode.data = action.payload;
      state.connectedCode.error = "";
    });
    builder.addCase(fetchCodePin.rejected, (state, action) => {
      state.connectedCode.loading = false;
      state.connectedCode.data = ""; // LOADING MOCK FOR NOW
      state.connectedCode.error = action.error.message;
    });
  }
});

// FOR FETCHING MEMBER INFO
export const fetchMemberInfo = createAsyncThunk("searchInfo/fetchMemberInfo", (memberId) => {
  return apiCall({ url: SEARCH_INFO.fetch_member_info_by_memberId(memberId), method: "GET" }).then(
    (response) => response
  );
});

export const fetchbookingInfo = createAsyncThunk("searchInfo/fetchbookingInfo", (userSecurityId) => {
  return apiCall({ url: SEARCH_INFO.fetch_booking_info_by_memberId(userSecurityId), method: "GET" }).then(
    (response) => response
  );
});

export const updateUserPreferences = createAsyncThunk(
  "searchInfo/updateUserPreferences",
  (data, { rejectWithValue }) => {
    return apiCall({ url: SEARCH_INFO.fetch_User_Preferences(), method: "PUT", data }).catch((error) =>
      rejectWithValue({ ...error, values: data })
    );
  }
);

export const updateGender = createAsyncThunk("searchInfo/updateGender", ({ memberId, gender }, { rejectWithValue }) => {
  return apiCall({ url: SEARCH_INFO.update_gender(memberId, gender), method: "PUT" })
    .then((response) => response)
    .catch((error) => rejectWithValue({ ...error, values: { memberId, gender } }));
});

export const updateTimezone = createAsyncThunk(
  "searchInfo/updateTimezone",
  ({ userSecId, zone }, { rejectWithValue }) => {
    return apiCall({ url: SEARCH_INFO.update_timezone(userSecId, zone), method: "PUT" })
      .then((response) => response)
      .catch((error) => rejectWithValue({ ...error, values: { userSecId, zone } }));
  }
);

export const updateBilling = createAsyncThunk(
  "searchInfo/updateBilling",
  ({ userSecId, value }, { rejectWithValue }) => {
    return apiCall({ url: SEARCH_INFO.update_gender(userSecId, value), method: "PUT" })
      .then((response) => response)
      .catch((error) => rejectWithValue({ ...error, values: { userSecId, value } }));
  }
);

// FOR FETCHING TIMEZONES
export const fetchTimeZones = createAsyncThunk("searchInfo/fetchTimeZones", () => {
  return apiCall({ url: SEARCH_INFO.fetch_Time_Zones(), method: "GET" }).then((response) => response);
});
// FOR DELETING CODE AND PIN
export const fetchCodePin = createAsyncThunk("searchInfo/fetchCodePin", (userSecurityId) => {
  return apiCall({ url: SEARCH_INFO.fetch_Code_Pin(), method: "DELETE", userSecurityId }).then((response) => response);
});
export default searchInfo.reducer;
