import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { REDUX_KEYS } from "@config/app-config";
import {
  Box,
  Chip,
  Collapse,
  Grid,
  IconButton,
  InputAdornment,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import ClientStyles from "../../../ClientStyleConstants";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import PropTypes from "prop-types";
import { Search } from "@mui/icons-material";
import { appointmentHistoryList } from "@redux/slices/client/clientHistory.slice";
import { locales } from "@translations";
import AppointmentHistoryTable from "./table/appointmentHistoryTable";

const cell = ["Services", "Date & Time", "Location", "Total Amount", "Status"];

const AppointmentHistory = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const listData = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]);
  console.log(listData, "listDatalistData");
  const [appointmentHistory, setAppointmentHistory] = useState([]);

  useEffect(() => {
    return () => {
      dispatch(appointmentHistoryList());
    };
  }, []);

  const appointmentHistorySearch = (e) => {
    const history = [];
    listData?.map((historyData) => {
      historyData.services.map((historyList) => {
        if (historyList.serviceName === e.target.value) {
          history.push(historyData);
        }
      });
      if (historyData.services === e.target.value) {
        history.push(historyData);
      }
    });
    setAppointmentHistory(history);
  };

  return (
    <Box>
      <Grid container spacing={2} alignItems="center">
        <Grid item>
          <TextField
            size="medium"
            label="Search"
            onChange={appointmentHistorySearch}
            InputProps={{
              endAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              )
            }}
          />
        </Grid>
      </Grid>
      <TableContainer>
        <Table sx={{ minWidth: 1000, ml: 3, backgroundColor: "white" }} aria-label="simple table">
          <TableBody>
            {console.log("LISTDATA:", listData)}
            <AppointmentHistoryTable
              cell={cell}
              listData={appointmentHistory.length === 0 ? listData : listData.appointmentHistory}
            />
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AppointmentHistory;
