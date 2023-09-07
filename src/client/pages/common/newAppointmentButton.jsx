import { showSnackBar } from "@redux/slices/global";
import { useDispatch, useSelector } from "react-redux";
import React, { lazy, useState, useEffect, useRef } from "react";
import { getAllServiceGroups } from "@redux/slices/serviceGroup";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import { locales } from "@translations";
import { emitter } from "@utils/emitter";
import Backdrop from "@components/loader";
const NewAppointmentDialog = lazy(() => import("../appointment/dialog/newAppointmentDialog"));

function NewAppointmentButton({
  isAppointmentOpen,
  setAppointmentOpen,
  isOpenSuccessPopup,
  setIsOpenSuccessPopup,
  selectedService,
  setSelectedService,
  successData,
  setSuccessData
}) {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [serviceGroups, setServiceGroups] = useState([]);
  const globalReducer = useSelector((state) => state.globalReducer);
  /*-----new appointment dropdown utils-----*/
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
      handleClose: handleClose,
      id: "basic-button",
      isVisible: true,
      isLoading,
      menuItemClick: handleDialogOpen,
      onClickMethod: handleClick,
      open,
      options: serviceGroups,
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
            message: err?.message,
            type: "error"
          })
        );
      });
  }, []);
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setAppointmentOpen(false);
  };
  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <>
      {isOpenSuccessPopup && (
        <SuccessPopUp
          open={isOpenSuccessPopup}
          onClose={() => setIsOpenSuccessPopup(false)}
          successData={successData}
        />
      )}
      {isAppointmentOpen && (
        <NewAppointmentDialog
          isOpen={isAppointmentOpen}
          onClose={handleDialogOpen}
          defaultServiceGroup={selectedService}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
        />
      )}
    </>
  );
}

export default NewAppointmentButton;
