import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AppointmentHistoryTable from "@pages/client/components/clientHistory/appointmentHistory/appointmentHistoryTable.jsx";
import { useSelector, useDispatch } from "react-redux";
import { appointmentHistoryList } from "@redux/slices/client/clientHistory.slice";
import { REDUX_KEYS } from "@config/app-config";
import { locales } from "@translations";
import { useParams } from "react-router-dom";
import Backdrop from "@components/loader";

export default function AppointmentHistory(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { clientId } = useParams();

  const cell = [
    locales[language].SERVICES,
    locales[language].DATE_TIME,
    locales[language].LOCATION,
    locales[language].TOTAL_AMOUNT,
    locales[language].STATUS
  ];

  const dispatch = useDispatch();
  const appointmentHistoryData = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]).data;
  const appointmentHistoryDataLoading = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY])?.loading;
  const [filteredList, setFilteredList] = useState(appointmentHistoryData);
  const [searchedValue, setsearchedValue] = useState("");
  useEffect(() => {
    dispatch(appointmentHistoryList({ clientId, flag: false }));
  }, []);

  const appointmentHistorySearch = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);
    if (!searchVal) {
      setFilteredList(appointmentHistoryData.data);
      return;
    }

    const filterBySearch = appointmentHistoryData?.data?.filter((item) => {
      const servicePackage = `${item.serviceName}`.toLowerCase();
      const location = `${item.location}`.toLowerCase();

      return servicePackage.includes(searchVal.toLowerCase()) || location.includes(searchVal.toLowerCase());
    });
    setFilteredList(filterBySearch);
  };
  const appointmentTableList = () => {
    if (filteredList?.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList?.length < 1) {
      return [];
    }
    return appointmentHistoryData.data;
  };

  return (
    <Box p={0}>
      <TextField
        size="medium"
        onChange={appointmentHistorySearch}
        sx={{ mb: 2, mt: 1, width: "300px" }}
        label={locales[language].SEARCH_APPOINTMENT_HISTORY}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <Backdrop open={appointmentHistoryDataLoading} />
      <AppointmentHistoryTable cell={cell} appointmentHistoryData={appointmentTableList()} />
    </Box>
  );
}
