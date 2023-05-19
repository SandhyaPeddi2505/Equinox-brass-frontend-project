import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AppointmentHistoryTable from "@pages/client/components/clientHistory/appointmentHistory/appointmentHistoryTable.jsx";
import { useSelector, useDispatch } from "react-redux";
import { appointmentHistoryList } from "@redux/slices/client/clientHistory.slice";
import { REDUX_KEYS } from "@config/app-config";
// import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";

// const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Total Amount", "Quantity"];
const cell = ["Services", "Date & Time", "Location", "Total Amount", "Status"];

export default function AppointmentHistory() {
  const dispatch = useDispatch();
  const appointmentHistoryData = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]);
  console.log("appointmentHistoryData", appointmentHistoryData);

  // const servicePackage = useSelector((state) => state.servicePackage.data.servicePackages);

  // const [service, setServicePackages] = useState([]);
  const [filteredList, setFilteredList] = useState(appointmentHistoryData);
  const [searchedValue, setsearchedValue] = useState("");

  useEffect(() => {
    console.log("Amogh");
    dispatch(appointmentHistoryList());
  }, []);

  // const appointmentHistorySearch = (e) => {
  //   var packages = [];
  //   appointmentHistoryData?.map((packageData) => {
  //     packageData.services.map((serviceList) => {
  //       if (serviceList.serviceName === e.target.value) {
  //         packages.push(packageData);
  //       }
  //     });
  //     if (packageData.servicePackageName === e.target.value) {
  //       packages.push(packageData);
  //     }
  //   });
  //   setServicePackages(packages);
  // };

  const appointmentHistorySearch = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);
    if (searchVal === "") {
      setFilteredList(appointmentHistoryData.data);
      return;
    }
    const filterBySearch = appointmentHistoryData.data?.filter((item) => {
      if (item.servicePackage.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item.location.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      }
    });
    setFilteredList(filterBySearch);
  };
  const appointmentTableList = () => {
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    } else return appointmentHistoryData.data;
  };

  return (
    <Box p={0}>
      <TextField
        size="medium"
        onChange={appointmentHistorySearch}
        sx={{ mb: 2, mt: 1, ml: 3, width: "300px" }}
        label="Search Service name, Location etc."
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <AppointmentHistoryTable
        cell={cell}
        appointmentHistoryData={
          appointmentTableList().length === 0 ? [...appointmentHistoryData.data] : [...appointmentTableList()]
        }
      />
    </Box>
  );
}
