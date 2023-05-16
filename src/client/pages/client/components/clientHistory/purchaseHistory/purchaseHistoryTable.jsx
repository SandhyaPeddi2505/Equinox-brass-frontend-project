import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import PurchaseHistoryTable from "./table/purchaseHistIndex";
import { REDUX_KEYS } from "@config/app-config";
import { useSelector, useDispatch } from "react-redux";
import { purchaseHistoryList } from "@redux/slices/client/clientHistory.slice";

const cell = ["Items", "Date", "Location", "Total Amount", "Quantity", "Type"];

export default function ServicePackage() {
  const dispatch = useDispatch();
  const servicePackage = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]);
  console.log(servicePackage, "servicePackage");
  const [service, setServicePackages] = useState([]);

  useEffect(() => {
    return () => {
      dispatch(purchaseHistoryList());
    };
  }, []);

  const servicePackageSearch = (e) => {
    const packages = [];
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
      <PurchaseHistoryTable cell={cell} servicepackage={service.length === 0 ? servicePackage : service} />
    </Box>
  );
}
