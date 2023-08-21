import React, { useState, useRef } from "react";
import Practitioner from "./practitioner";
import { Box, Dialog, Grid, IconButton, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import stepperStyle from "@components/CommonStyleConstants";
import CloseIcon from "@mui/icons-material/Close";
import Notes from "@pages/appointment/components/notes";
import RescheduleStyles from "./RescheduleStyles";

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

  const onSubmit = () => {
    console.log("submit");
  };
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
          </Grid>
        </form>
      </Dialog>
    </>
  );
};
export default RescheduleAppointment;
