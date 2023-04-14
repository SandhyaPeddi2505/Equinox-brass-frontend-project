// import packages
import React, { useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { CssBaseline, responsiveFontSizes, useMediaQuery, ThemeProvider, createTheme } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import * as locales from "@mui/material/locale";

// import MUI theme config
import theme from "./theme";

// import redux actions
import { darkModeAction } from "@redux/slices/global";

// import components
import SnackBarAlerts from "@components/snackBarAlerts";

// import routes
import BrassRoutes from "./routes";
import { fetchEventDeteailsThunk, fetchResourceDeteailsThunk } from "@redux/slices/calendarSlice";

const App = () => {
  const dispatch = useDispatch();

  const globalReducer = useSelector((state) => state.globalReducer);
  const { darkMode, snackBar, language } = globalReducer;

  const themeWithMode = responsiveFontSizes(
    useMemo(() => createTheme(darkMode, locales[language]), [darkMode, language])
  );

  const prefersDarkMode = useMediaQuery(`(prefers-color-scheme: light)`);

  useEffect(() => {
    dispatch(fetchEventDeteailsThunk());
    dispatch(fetchResourceDeteailsThunk());
    dispatch(darkModeAction(theme("LIGHT")));
  }, [prefersDarkMode, dispatch]);

  return (
    <ThemeProvider theme={themeWithMode}>
      <LocalizationProvider dateAdapter={AdapterMoment}>
        <CssBaseline />
        <BrassRoutes />
        <SnackBarAlerts open={snackBar.open} message={snackBar.message} type={snackBar.type} />
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default App;
