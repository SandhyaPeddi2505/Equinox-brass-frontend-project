import React, { useEffect, useState } from "react";
import { addNewClient, fetchClientList } from "@redux/slices/addNewClient";

import AddNewClient from "@pages/client/dialog/addNewClient";
import ClientTable from "./main/clientTable";
import { emitter } from "@utils/emitter";
import { useDispatch } from "react-redux";

const Client = (props) => {
  const [clientDialogopen, setClientDialogopen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchClientList());
  }, []);

  const dialogHandleClose = () => {
    dispatch(fetchClientList())
    .unwrap()
    .then((resp) => {
        })
    .catch((err) => {
      dispatch(
        closeSnackBar({
          open: true,
          message: err,
          type: "error"
        })
      );
    });
    setClientDialogopen(!clientDialogopen);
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
    </>
  );
};
export default Client;
