import React, { useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";
import { Close } from "@mui/icons-material";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { locales } from "@translations";
import RescheduleStyles from "@pages/appointment/dialog/rescheduleAppointment/RescheduleStyles";
import { useDispatch, useSelector } from "react-redux";
import { getDayDateFormat } from "@utils/date";
import moment from "moment";
import { first as _first, isEmpty as _isEmpty } from "lodash";
import { TIME_FORMAT } from "@config/app-config";
import { Controller, useForm } from "react-hook-form";
import { fetchServicesByLocationIdAndTrainer } from "@redux/slices/appointmentSlice";
import Backdrop from "@components/loader";

function EditServices({ appointmentDetails, handleClose }) {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const servicesByLocation = useSelector((state) => state.appointment?.data?.data);
  const isServiceGroupsLoading = useSelector((state) => state.appointment.loading);

  const appointmentDate = appointmentDetails?.appointmentDate;
  const customerData = appointmentDetails?.customer;
  const practitionerData = appointmentDetails?.customer?.serviceDetail?.practitioner;
  const { control, handleSubmit, watch } = useForm({ mode: "onChange" });
  const onSubmit = (data) => {
    console.log(data);
  };
  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && !_isEmpty(practitionerData)) {
      const payload = { locationId: appointmentDetails?.locationId, trainerId: practitionerData?.id };

      dispatch(fetchServicesByLocationIdAndTrainer(payload));
    }
  }, [appointmentDetails, practitionerData]);
  const selectedService = watch("service");
  console.log(servicesByLocation, "servicesByLocation");
  return (
    <Dialog
      disableEscapeKeyDown
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      PaperProps={DialogStyles().dialogBoxPaperProps}
    >
      <Box sx={DialogStyles().appointmentDialogWrapper}>
        <DialogTitle sx={{ paddingBottom: "10px" }} id="customized-dialog-title">
          {" "}
          <Typography>
            {locales[language].EDIT_SERVICE_FOR}{" "}
            <span style={{ fontWeight: "600" }}>
              {customerData?.firstname} {customerData?.lastname}
            </span>
          </Typography>
          <Typography sx={{ marginTop: "5px", fontWeight: "600" }}>
            {getDayDateFormat(appointmentDate)} |{" "}
            {moment(_first(practitionerData?.timeSlots)?.start).format(TIME_FORMAT.TIME) + " - "}
            {moment(_first(practitionerData?.timeSlots)?.end).format(TIME_FORMAT.TIME)}
          </Typography>
        </DialogTitle>
        <Close sx={DialogStyles().appointmentCloseBtn} onClick={handleClose}></Close>
      </Box>
      {isServiceGroupsLoading ? (
        <Backdrop open={isServiceGroupsLoading} />
      ) : (
        <DialogContent sx={{ paddingTop: "0" }}>
          <Divider />
          <Typography sx={RescheduleStyles().appointmentsRemaining}>
            {locales[language].SERVICES_AVAILABLE} : {practitionerData?.name}
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            {servicesByLocation?.length > 0 &&
              servicesByLocation.map((service) => (
                <FormControl fullWidth key={service.serviceGroupId}>
                  <Controller
                    name="service"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <RadioGroup aria-labelledby="demo-radio-buttons-group-label" {...field}>
                        {" "}
                        <FormControlLabel
                          sx={DialogStyles().radioLabel}
                          control={<Radio sx={DialogStyles().checkBoxStyle} />}
                          label={service.serviceGroupName}
                          value={service.serviceGroupId}
                        />
                      </RadioGroup>
                    )}
                  />
                </FormControl>
              ))}
            <Box mt={3} sx={RescheduleStyles().btnWrapper}>
              <Button sx={RescheduleStyles().proceedButtons} disabled={!selectedService} type="submit">
                {locales[language].SAVE}
              </Button>
            </Box>{" "}
          </form>
        </DialogContent>
      )}
    </Dialog>
  );
}

export default EditServices;
