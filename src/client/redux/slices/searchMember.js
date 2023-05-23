import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { SEARCH_MEMBER } from "@config/api-config";
import { apiCall } from "@config/http-config";
import { getMemberData } from "@redux/mockData/searchInfoMock";

const initialState = {
  memberInfo: { loading: false, data: [], error: "" }
};

export const searchMember = createSlice({
  name: "searchMember",
  initialState,
  reducers: {
    clearMembersData: (state) => {
      state.memberInfo = { loading: false, data: [], error: "" };
    }
  },
  extraReducers: (builder) => {
    // FOR FETCHING MEMBER INFO
    builder.addCase(fetchsearchByMemberId.pending, (state) => {
      state.memberInfo.loading = true;
      state.memberInfo.data = [];
      state.memberInfo.error = "";
    });
    builder.addCase(fetchsearchByMemberId.fulfilled, (state, action) => {
      state.memberInfo.loading = false;
      state.memberInfo.data = action.payload;
      state.memberInfo.error = "";
    });
    builder.addCase(fetchsearchByMemberId.rejected, (state, action) => {
      state.memberInfo.loading = false;
      state.memberInfo.data = getMemberData; // LOADING MOCK FOR NOW
      state.memberInfo.error = action.error.message;
    });
  }
});

// FOR FETCHING MEMBER INFO
export const fetchsearchByMemberId = createAsyncThunk("searchMember/fetchsearchByMemberId", (payload) => {
  return apiCall({ url: SEARCH_MEMBER.fetch_search_By_MemberId(payload), method: "GET" }).then((response) => response);
});

export const { clearMembersData } = searchMember.actions;

export default searchMember.reducer;
