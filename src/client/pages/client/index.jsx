import { Box, Chip, Paper, Tab, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AddNewClient from "@pages/client/dialog/addNewClient";
import ClientTable from "./main/clientTable";
import Notes from "./main/notes";
import { emitter } from "@utils/emitter";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import { getServiceDetails } from "@redux/slices/serviceDetails";

const Client = (props) => {
  const [clientDialogopen, setClientDialogopen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLocationDetails());
  }, []);

  const dialogHandleClose = () => {
    setClientDialogopen(!clientDialogopen);
    console.log("called");
  };

  const saveAddOnsData = (data) => {
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
    dispatch(addServicesData(data));
  };

  useEffect(() => {
    const onClickMethod = () => {
      setClientDialogopen(true);
    };
    const btnAttr = {
      title: "Add New Client",
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);

  return (
    <>
      <ClientTable></ClientTable>
      <AddNewClient clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose} />
      <Notes />
    </>
  );
};
export default Client;
