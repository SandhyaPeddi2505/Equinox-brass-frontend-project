import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import ClientDataTable from "../table";
import { useSelector, useDispatch } from "react-redux";
import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";

const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Total Amount", "Quantity"];

export default function ServicePackage() {
  const dispatch = useDispatch();
  const servicePackage = useSelector((state) => state.servicePackage.data.servicePackages);
  const [service, setServicePackages] = useState([]);

  useEffect(() => {
    return () => {
      dispatch(getServicePackageGroups());
    };
  }, []);

  const servicePackageSearch = (e) => {
    var packages = [];
    servicePackage?.map((packageData) => {
      packageData.services.map((serviceList) => {
        if (serviceList.serviceName === e.target.value) {
          packages.push(packageData);
        }
      });
      if (packageData.servicePackageName === e.target.value) {
        packages.push(packageData);
      }
    });
    setServicePackages(packages);
  };

  return (
    <Box p={0}>
      <TextField
        size="medium"
        onChange={servicePackageSearch}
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
      <ClientDataTable cell={cell} servicepackage={service.length === 0 ? servicePackage : service} />
    </Box>
  );
}
