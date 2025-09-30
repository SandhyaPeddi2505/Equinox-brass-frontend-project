import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@config/http-config";
import { REDUX_KEYS } from "@config/app-config";
import { WAIVER_FORM } from "@config/api-config";

const initialState = {
  sendSpaWaiverEmail: { loading: false, success: false, error: "" }
};

const waiverFormSlice = createSlice({
    name: REDUX_KEYS.WAIVER_FORM,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(sendSpaWaiverEmail.pending, (state) => {
            state.sendSpaWaiverEmail.loading = true;
            state.sendSpaWaiverEmail.success = false;
            state.sendSpaWaiverEmail.error = "";
        });
        builder.addCase(sendSpaWaiverEmail.fulfilled, (state) => {
            state.sendSpaWaiverEmail.loading = false;
            state.sendSpaWaiverEmail.success = true;
        });
        builder.addCase(sendSpaWaiverEmail.rejected, (state, action) => {
            state.sendSpaWaiverEmail.loading = false;
            state.sendSpaWaiverEmail.error = action.error.message;
        });
    }
});

export const sendSpaWaiverEmail = createAsyncThunk("sendSpaWaiverEmail",({eventInstanceId, clientId}) => {
        return apiCall({
            url: WAIVER_FORM.sendSpaWaiverEmail({eventInstanceId, clientId}),method: "POST"}).then(
                (response)=> response);
    }
);


export default waiverFormSlice.reducer;
