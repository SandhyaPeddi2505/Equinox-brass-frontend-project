import {
    createSlice,
    createAsyncThunk
} from "@reduxjs/toolkit";
import {
    apiCall
} from "@config/http-config";
import {
    REDUX_KEYS
} from "@config/app-config";
import {
    SERVICEDETAILS
} from "@config/api-config";
const initialState = {
    loading: false,
    error: "",
    success: "",
    data: [],
    createData: []
};
// REGISTER MEMBER REDUCER
export const serviceDetails = createSlice({
    name: REDUX_KEYS.SERVICE_DETAILS,
    initialState,
    reducers: {
        registerUser: (state, {
            payload
        }) => {
            state.data = {
                ...payload.data
            };
            payload.callBack();
        },
        clearRegisterUser: (state) => {
            state.loading = false;
            state.success = {
                IsSuccess: false
            };
            state.error = "";
            state.data = [];
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getServiceDetails.pending, (state) => {
            state.loading = true;
            state.error = "";
            state.success = "";
            state.data = [];
        });
        builder.addCase(getServiceDetails.fulfilled, (state, action) => {
            state.loading = false;
            state.success = "success";
            state.data = action.payload;
            state.error = "";
        });
        builder.addCase(getServiceDetails.rejected, (state, action) => {
            state.loading = false;
            state.success = {
                IsSuccess: true
            };
            state.error = "";
            state.data = [];
        });
    }
});
export const getServiceDetails = createAsyncThunk("getServiceDetailsData", (data) => {
    return apiCall({
        url: SERVICEDETAILS.getServiceDetails(data),
        method: "GET",
        data
    }).then((response) => {
        return response;
    });
});
export const {
    registerUser,
    clearRegisterUser
} = serviceDetails.actions;
export default serviceDetails.reducer;