import "../appointment/index.scss";

import React, { lazy, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import BookingSummaryDialog from "./dialog/bookingSummaryDialog";
import { emitter } from "@utils/emitter";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));

const Appointment = () => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleDialogOpen = (service) => {
    handleClose();
    setAppointmentOpen(!isAppointmentOpen);
    if (service) {
      setSelectedService(service);
    }
  };

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({
      id: "basic-button",
      title: locales[language].NEW_APPOINTMENT,
      onClickMethod: handleClick,
      isVisible: true,
      ariaControls: anchorEl ? "basic-menu" : undefined,
      ariaHaspopup: "true",
      ariaExpanded: anchorEl ? "true" : undefined,
      options: serviceGroups,
      handleClose: handleClose,
      menuItemClick: handleDialogOpen,
      anchorEl,
      open
    });
  }, [language, serviceGroups, open, anchorEl]);

  useEffect(() => {
    setLoading(true);
    dispatch(getServiceGroups())
      .unwrap()
      .then((resp) => {
        if (resp?.data?.length) {
          setServiceGroups(
            resp?.data.map((item) => {
              return {
                ...item,
                label: item.serviceGroupName,
                id: item.serviceGroupId
              };
            })
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  }, []);

  return (
    <>
      {isAppointmentOpen && (
        <NewAppointmentDialog isOpen={isAppointmentOpen} onClose={handleDialogOpen} selectedService={selectedService} />
      )}
      <br />
      <br />
      <BookingSummaryDialog />
    </>
  );
};

export default Appointment;
