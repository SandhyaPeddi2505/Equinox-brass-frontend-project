import React, { useEffect } from "react";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import ClientDataTable from "../table";
import { useSelector, useDispatch } from "react-redux";
import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";

const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Total Amount", "Quantity"];
const rowData = [
  {
    ServicePackageName: "THE GREY Exfolating Face Scrub",
    StartDate: "03/21/2023",
    ValidTill: "03/21/2023",
    Location: "Dallas, Market Place",
    TotalAmount: "198.00",
    Quantity: "04"
  },
  {
    ServicePackageName: "THE GREY Exfolating Face Scrub",
    StartDate: "03/21/2023",
    ValidTill: "03/21/2023",
    Location: "Dallas, Market Place",
    TotalAmount: "198.00",
    Quantity: "04"
  }
];

export default function ServicePackage() {
  const dispatch = useDispatch();
  const servicePackage = useSelector((state) => state.servicePackage.data.servicePackages);

  useEffect(() => {
    return () => {
      dispatch(getServicePackageGroups());
    };
  }, []);

  const demo = (e) => {};

  return (
    <Box p={0}>
      <TextField
        size="medium"
        onChange={demo}
        sx={{ mb: 2, mt: 1, ml: 3, width: "300px" }}
        label="Search Practitioner Name"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search />
            </InputAdornment>
          )
        }}
      />
      <ClientDataTable cell={cell} servicepackage={servicePackage} />
    </Box>
  );
}
