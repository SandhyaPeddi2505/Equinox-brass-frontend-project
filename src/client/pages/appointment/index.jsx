import "../appointment/index.scss";

import React, { lazy, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import DropdownMenu from "../../components/dropdownMenu";
import { locales } from "@translations";
import BookingSummaryDialog from "./dialog/bookingSummaryDialog";
import CommonStyleConstants from "../../components/CommonStyleConstants";

const NewAppointmentDialog = lazy(() => import("./dialog/newAppointmentDialog"));

const Appointment = () => {
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [serviceGroups, setServiceGroups] = useState([]);
  const [isAppointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleDialogOpen = (service) => {
    setAppointmentOpen(!isAppointmentOpen);
    if (service) {
      setSelectedService(service);
    }
  };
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
      <DropdownMenu
        buttonLabel={locales[language].NEW_APPOINTMENT}
        handleAction={handleDialogOpen}
        anchor={isAppointmentOpen}
        options={serviceGroups}
        isLoading={isLoading}
      />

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
