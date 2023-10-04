import { createSlice } from "@reduxjs/toolkit";
import theme from "../../theme";

export const globalSlice = createSlice({
  name: "globalStore",
  initialState: {
    darkMode: theme("LIGHT"),
    snackBar: {
      open: false,
      message: "",
      type: "success"
    },
    language: "enUS",
    isLoading: false
  },
  reducers: {
    showSnackBar: (state, action) => {
      state.snackBar = action.payload;
    },
    closeSnackBar: (state, action) => {
      state.snackBar = action.payload;
    },
    darkModeAction: (state, action) => {
      state.darkMode = action.payload;
    },
    languageAction: (state, action) => {
      state.language = action.payload;
    },
    setLoader: (state, action) => {
      state.isLoading = action.payload;
    }
  }
});

export const { showSnackBar, closeSnackBar, darkModeAction, languageAction, setLoader } = globalSlice.actions;

export default globalSlice.reducer;
