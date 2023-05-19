import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import PurchaseHistoryTable from "@pages/client/components/clientHistory/purchaseHistory/purchaseHistoryTable.jsx";
import { useSelector, useDispatch } from "react-redux";
import { purchaseHistoryList } from "@redux/slices/client/clientHistory.slice";
import { REDUX_KEYS } from "@config/app-config";
// import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";

// const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Total Amount", "Quantity"];
const cell = ["Items", "Date", "Location", "Total Amount", "Quantity", "Type"];

export default function PurchaseHistory() {
  const dispatch = useDispatch();
  const servicePackage = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]);
  // const servicePackage = useSelector((state) => state.servicePackage.data.servicePackages);

  console.log("servicePackage", servicePackage);
  const [service, setServicePackages] = useState([]);

  useEffect(() => {
    dispatch(purchaseHistoryList());
  }, []);

  const purchaseHistorySearch = (e) => {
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
        onChange={purchaseHistorySearch}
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
