import React, { useState, useRef } from "react";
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
import { locales } from "@translations";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

const RescheduleAppointment = ({ appointmentDetails, isOpen, onClose }) => {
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
      selectedDate: "",
      selectedTime: ""
    }
  });
  const formRef = useRef();
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [practitioner, setPractitioner] = useState([]);
  const [practitionerData, setPractitionerData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAny, setIsAny] = useState(false);
  const [selectedGender, setSelectedGender] = useState({});
  const [showPractitioner, setShowPractitioner] = useState(false);
  const [selectedPractitionerTypes, setSelectedPractitionerTypes] = useState({
    anyGenderSpecific: [],
    selectedPractitioner: [],
    unSelectedPractitioner: [],
    allPractitioner: [],
    isAny: false
  });
  const initialPractitioner = appointmentDetails?.customer?.serviceDetail?.practitioner;

  const onSubmit = (data) => {
    console.log(data, "submit");
  };
  const timeSlot = ["07-10", "11-15"];
  return (
    <>
      <Dialog
        // maxWidth={dialogStyle().dialogBoxMaxWidth}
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
                name={"date"}
                control={control}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label={locales[language].START_DATE}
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
                name={"timeSlot"}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    freeSolo
                    options={timeSlot}
                    sx={RescheduleStyles().autoCompleteTextFeild}
                    value={new Date()}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={locales[language].TIME_SLOTS}
                        variant="outlined"
                        sx={RescheduleStyles().autoCompleteText}
                      />
                    )}
                    onChange={(e) => {
                      onChange(e.target.value);
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item md={12}>
              <Typography>Select Practitioner</Typography>
              <Typography>Practitioner Preference : {initialPractitioner.trainerPref}</Typography>
              {!showPractitioner && (
                <>
                  <Typography>Selected Practitioner : {initialPractitioner.name}</Typography>
                  <Typography onClick={() => setShowPractitioner(true)}>Edit</Typography>
                </>
              )}
            </Grid>
            <Grid item md={12}>
              {showPractitioner && (
                <Practitioner
                  control={control}
                  setSelectedGender={setSelectedGender}
                  selectedGender={selectedGender}
                  locationId={appointmentDetails?.locationId}
                  appointmentDetails={appointmentDetails}
                  practitioner={practitioner}
                  setPractitioner={setPractitioner}
                  practitionerData={practitionerData}
                  setPractitionerData={setPractitionerData}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                  isAny={isAny}
                  setIsAny={setIsAny}
                  setSelectedPractitionerTypes={setSelectedPractitionerTypes}
                  selectedPractitionerTypes={selectedPractitionerTypes}
                />
              )}
            </Grid>

            <Grid item md={12}>
              <Notes />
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
