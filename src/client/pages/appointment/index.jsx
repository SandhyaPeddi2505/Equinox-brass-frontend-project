import "../appointment/index.scss";

import React, { lazy, useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getAllServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import { emitter } from "@utils/emitter";
import CalendarView from "../calendar/index.jsx";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));

const Appointment = () => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const globalReducer = useSelector((state) => state.globalReducer);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);

  /* -----new appointment dropdown utils----- */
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
      anchorEl,
      ariaControls: anchorEl ? "basic-menu" : undefined,
      ariaHaspopup: "true",
      ariaExpanded: anchorEl ? "true" : undefined,
      handleClose,
      id: "basic-button",
      isVisible: true,
      isLoading,
      menuItemClick: handleDialogOpen,
      onClickMethod: handleClick,
      open,
      options: serviceGroups,
      pageHeader: "Scheduler",
      showMenu: true,
      title: locales[language].NEW_APPOINTMENT
    });
  }, [language, serviceGroups, open, anchorEl]);

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    setLoading(true);
    dispatch(getAllServiceGroups())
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
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setAppointmentOpen(false);
  };
  return (
    <>
      {isOpenSuccessPopup && (
        <SuccessPopUp open={isOpenSuccessPopup} onClose={() => setIsOpenSuccessPopup(false)} data={successData} />
      )}
      {isAppointmentOpen ? (
        <NewAppointmentDialog
          isOpen={isAppointmentOpen}
          onClose={handleDialogOpen}
          defaultServiceGroup={selectedService}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
        />
      ) : (
        <CalendarView />
      )}
    </>
  );
};

export default Appointment;
