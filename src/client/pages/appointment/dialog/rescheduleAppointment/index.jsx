import React, { useState, useRef, useEffect } from "react";
import Practitioner from "./practitioner";
import { Box, Dialog, Grid, IconButton, Typography, TextField, Autocomplete, Button } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import stepperStyle from "@components/CommonStyleConstants";
import CloseIcon from "@mui/icons-material/Close";
import Notes from "@pages/appointment/components/notes";
import RescheduleStyles from "./RescheduleStyles";
import { getPractitionersAvailabilities } from "@redux/slices/appointmentSlice";
import { convertDateToUTC, convertTimeToUTC, getYearMonthDateFormat } from "@utils/date";
import { encryptData } from "@utils/common";
import { isEmpty, first as _first } from "lodash";
import Availabilities from "./availabilities";
import { locales } from "@translations";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import Backdrop from "@components/loader";
import { updateAppointment } from "@redux/slices/appointmentSlice";
import { timeSlots } from "@utils/countDownTimer";
import { errorMessage } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";

const RescheduleAppointment = ({ appointmentDetails, isOpen, onClose, handleAppointmentSuccess, setSuccessData }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    getValues,
    setValue,
    watch,
    trigger,
    clearErrors
  } = useForm({
    defaultValues: {
      appointmentDate: "",
      appointmentSlot: "",
      serviceId: "",
      locationId: "",
      initialPractitioner: ""
    }
  });

  const { appointmentDate, appointmentSlot, serviceId, locationId, initialPractitioner } = getValues();
  const formRef = useRef();
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const [isLoading, setIsLoading] = useState(false);
  const [isAny, setIsAny] = useState(false);
  const [selectedGender, setSelectedGender] = useState({});
  const [showPractitioner, setShowPractitioner] = useState(false);
  const [availabilities, setAvailabilities] = useState([]);
  const [notes, setNotes] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState({});
  const [time, setTime] = useState("");
  const [selectedPractitionerTypes, setSelectedPractitionerTypes] = useState({
    anyGenderSpecific: [],
    selectedPractitioner: [],
    unSelectedPractitioner: [],
    allPractitioner: [],
    isAny: false
  });

  useEffect(() => {
    watch("appointmentDate");
    watch("appointmentSlot");
    watch("selectedTime");
    watch("serviceId");
    watch("locationId");
    watch("initialPractitioner");
  }, []);

  useEffect(() => {
    if (!isEmpty(appointmentDetails)) {
      const customerDetails = appointmentDetails?.customer;
      const practitionerDetails = customerDetails?.serviceDetail?.practitioner;
      setValue("serviceId", customerDetails?.serviceDetail?.id);
      setValue("locationId", appointmentDetails?.locationId);
      setValue("initialPractitioner", practitionerDetails);
      setValue("appointmentDate", new Date(getYearMonthDateFormat(_first(practitionerDetails?.timeSlots)?.start)));
    }
  }, [setValue, appointmentDetails]);

  useEffect(() => {
    if (initialPractitioner?.id && locationId && appointmentDate) {
      const apiPayload = {
        selectedIds: [initialPractitioner?.id],
        unselectedIds: [],
        any: false,
        locationId,
        selectedDate: convertDateToUTC(appointmentDate)
      };
      setIsLoading(true);
      dispatch(getPractitionersAvailabilities(apiPayload))
        .unwrap()
        .then((resp) => {
          setIsLoading(false);
          setAvailabilities(resp);
        })
        .catch((err) => {
          setIsLoading(false);
          setAvailabilities([]);
        });
    }
  }, [appointmentDate, locationId, initialPractitioner, appointmentSlot]);
  console.log(appointmentDate);
  const onSubmit = (data) => {
    const reschedulePayload = {
      applyToSeries: false,
      validationOnly: false,
      rescheduledBy: createdBy,
      appointmentNotes: notes ? encryptData(notes) : "",
      event: {
        startDate: convertDateToUTC(data.appointmentDate),
        startTime: convertTimeToUTC(selectedTimeSlot.startTime),
        employees: [initialPractitioner.id]
      }
    };
    console.log(reschedulePayload, data);
    // setIsLoading(true);
    // dispatch(updateAppointment(reschedulePayload, appointmentDetails?.appointmentId))
    //   .unwrap()
    //   .then((resp) => {
    //     setIsLoading(false);
    //     if (resp) {
    //       const customerDetails = appointmentDetails?.customer;
    //       const serviceDetails = appointmentDetails?.customer?.serviceDetail;

    //       setSuccessData({
    //         customerDetails: { firstName: customerDetails?.firstname, lastName: customerDetails?.lastname },
    //         services: [
    //           {
    //             appointmentDate,
    //             name: serviceDetails.name,
    //             isReccuring: false,
    //             startTime: selectedTimeSlot?.startTime,
    //             endTime: selectedTimeSlot?.endTime,
    //             addOns: [],
    //             practitionerName: initialPractitioner?.name
    //           }
    //         ]
    //       });
    //       handleAppointmentSuccess();
    //     }
    //   })
    //   .catch((err) => {
    //     setIsLoading(false);
    //     dispatch(
    //       showSnackBar({
    //         open: true,
    //         message: err?.message,
    //         type: "error"
    //       })
    //     );
    //   });
  };
  return (
    <>
      <Dialog
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
        open={isOpen}
        maxWidth="sm"
        onClose={() => {
          onClose();
        }}
      >
        <Box sx={RescheduleStyles().header}>
          <Typography>Reschedule Appointment</Typography>
          <Box sx={stepperStyle().stepperCloseButtonsRight}>
            <IconButton onClick={onClose} aria-label="close">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
        <form onSubmit={handleSubmit(onSubmit)} ref={formRef}>
          <Grid container sx={RescheduleStyles().containerBox}>
            <Grid item md={6}>
              <Controller
                name={"appointmentDate"}
                control={control}
                rules={{ required: errorMessage.required }}
                defaultValue={appointmentDate}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      defaultValue={appointmentDate}
                      label={locales[language].SELECT_DATE}
                      sx={RescheduleStyles().datepickerStyle}
                      onChange={(event) => {
                        onChange(event);
                      }}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                )}
              />
            </Grid>
            <Grid item md={6}>
              <Controller
                control={control}
                name={"appointmentSlot"}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    freeSolo
                    options={timeSlots}
                    onChange={(event, values) => {
                      onChange(values);
                      values ? setTime(values) : setTime("");
                    }}
                    value={value}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select Time"
                        variant="outlined"
                        onChange={onChange}
                        sx={RescheduleStyles.startTime}
                        // error={!!errors.appointmentSlot}
                        // helperText={errors.appointmentSlot ? errors.appointmentSlot.message : null}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item md={12}>
              <Typography>Select Practitioner</Typography>
              <Typography>Practitioner Preference : {initialPractitioner?.trainerPref}</Typography>
              {!showPractitioner && (
                <>
                  <Typography>Selected Practitioner : {initialPractitioner?.name}</Typography>
                  <Typography onClick={() => setShowPractitioner(true)}>Edit</Typography>
                </>
              )}
            </Grid>
            {isLoading ? (
              <Backdrop open={isLoading} />
            ) : (
              <>
                <Grid item md={12}>
                  {showPractitioner && (
                    <Practitioner
                      control={control}
                      setSelectedGender={setSelectedGender}
                      selectedGender={selectedGender}
                      locationId={locationId}
                      serviceId={serviceId}
                      isAny={isAny}
                      setIsAny={setIsAny}
                      setSelectedPractitionerTypes={setSelectedPractitionerTypes}
                      selectedPractitionerTypes={selectedPractitionerTypes}
                    />
                  )}
                </Grid>
                <Availabilities
                  serviceDetails={appointmentDetails?.customer?.serviceDetail}
                  timeSlotDetails={availabilities?.selectedIdTimeSlots}
                  appointmentDate={appointmentDate}
                  appointmentSlot={appointmentSlot}
                  selectedTimeSlot={selectedTimeSlot}
                  setSelectedTimeSlot={setSelectedTimeSlot}
                />
              </>
            )}
            <Grid item md={12}>
              <Notes onChange={(e) => setNotes(e.target.value)} />
            </Grid>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Button sx={RescheduleStyles().proceedButtons} type="submit">
                {locales[language].RESCHEDULE}
              </Button>
            </Box>
          </Grid>
        </form>
      </Dialog>
    </>
  );
};
export default RescheduleAppointment;
