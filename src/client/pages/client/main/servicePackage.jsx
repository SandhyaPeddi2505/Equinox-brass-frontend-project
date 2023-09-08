import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Search } from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import ClientDataTable from "../table";
import { useSelector, useDispatch } from "react-redux";
import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";
import { useParams } from "react-router-dom";
import Backdrop from "@components/loader";

// const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Total Amount", "Quantity", ""];
const cell = ["Service Package Name", "Start Date", "Valid Till", "Location", "Quantity"];
export default function ServicePackage(props) {
  const dispatch = useDispatch();
  const servicePackage = useSelector((state) => state.servicePackage.data.data);
  const [service, setServicePackages] = useState([]);
  const [isLoading, setIsLoading] = useState([]);
  const { clientId } = useParams();

  useEffect(() => {
    setIsLoading(true);
    // return () => {
    dispatch(getServicePackageGroups(clientId))
      .then(() => {
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
    // };
  }, [getServicePackageGroups]);

  /* This will be used for searching the service packages. */
  /* const servicePackageSearch = (e) => {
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
  }; */

  return (
    <Box p={0}>
      {!isLoading ? (
        <ClientDataTable cell={cell} servicepackage={service.length === 0 ? servicePackage : service} />
      ) : (
        <Backdrop open={isLoading} />
      )}
    </Box>
  );
}
