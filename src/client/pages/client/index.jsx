import React, { useEffect, useState } from "react";
import { fetchClientList } from "@redux/slices/addNewClient";
import { closeSnackBar } from "@redux/slices/global";
import AddNewClient from "@pages/client/dialog/addNewClient";
import ClientTable from "./main/clientTable";
import { emitter } from "@utils/emitter";
import { useDispatch } from "react-redux";
import Backdrop from "@components/loader";

const Client = (props) => {
  const [clientDialogopen, setClientDialogopen] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // loading of data

  const dispatch = useDispatch();
  useEffect(() => {
    setIsLoading(true);
    dispatch(fetchClientList())
      .unwrap()
      .then((response) => {
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  const dialogHandleClose = () => {
    setIsLoading(true);
    dispatch(fetchClientList())
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err,
            type: "error"
          })
        );
        setIsLoading(false);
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

  return !isLoading ? (
    <>
      <ClientTable isLoading={isLoading} />
      <AddNewClient clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose} />
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};
export default Client;
