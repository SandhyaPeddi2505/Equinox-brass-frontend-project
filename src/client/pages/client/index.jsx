import React, { useEffect, useState } from "react";
import { fetchClientList } from "@redux/slices/addNewClient";
import { closeSnackBar } from "@redux/slices/global";
import AddNewClient from "@pages/client/dialog/addNewClient";
import ClientTable from "./main/clientTable";
import { emitter } from "@utils/emitter";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import Backdrop from "@components/loader";

const Client = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [clientDialogopen, setClientDialogopen] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // loading of data

  const dispatch = useDispatch();

  const dialogHandleClose = () => {
    setIsLoading(true);
    const paginationData = {
      searchData: "" || "*",
      page: 0,
      pageSize: 0,
      isClientSearch: true
    };
    dispatch(fetchClientList(paginationData))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err?.message,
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
      title: locales[language].ADD_NEW_CLIENT,
      pageHeader: locales[language].CLIENTS_LIST,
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
