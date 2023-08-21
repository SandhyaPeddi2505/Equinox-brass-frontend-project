import React, { useState, useRef, useEffect } from "react";
import Practitioner from "./practitioner";
import { Box, Dialog, Grid, IconButton, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import stepperStyle from "@components/CommonStyleConstants";
import CloseIcon from "@mui/icons-material/Close";
import Notes from "@pages/appointment/components/notes";
import RescheduleStyles from "./RescheduleStyles";
import { getPractitionersAvailabilities } from "@redux/slices/appointmentSlice";
import { convertDateToUTC } from "@utils/date";
import { isEmpty } from "lodash";
import Availabilities from "./availabilities";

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
      selectedTime: "",
      serviceId: "",
      locationId: "",
      initialPractitioner: ""
    }
  });

  const { selectedDate, selectedTime, serviceId, locationId, initialPractitioner } = getValues();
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
  const [availabilities, setAvailabilities] = useState([]);
  const [notes, setNotes] = useState("");
  const [selectedPractitionerTypes, setSelectedPractitionerTypes] = useState({
    anyGenderSpecific: [],
    selectedPractitioner: [],
    unSelectedPractitioner: [],
    allPractitioner: [],
    isAny: false
  });

  useEffect(() => {
    watch("selectedDate");
    watch("selectedTime");
    watch("serviceId");
    watch("locationId");
    watch("initialPractitioner");
  }, []);

  useEffect(() => {
    if (!isEmpty(appointmentDetails)) {
      setValue("serviceId", appointmentDetails?.customer?.serviceDetail?.id);
      setValue("locationId", appointmentDetails?.locationId);
      setValue("initialPractitioner", appointmentDetails?.customer?.serviceDetail?.practitioner);
    }
  }, [setValue, appointmentDetails]);

  useEffect(() => {
    if (initialPractitioner?.id && locationId) {
      const apiPayload = {
        selectedIds: [initialPractitioner?.id],
        unselectedIds: [],
        any: false,
        locationId,
        selectedDate: convertDateToUTC("2023-08-21")
      };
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
  }, [selectedDate, locationId, initialPractitioner]);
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
              <Typography>Practitioner Preference : {initialPractitioner?.trainerPref}</Typography>
              {!showPractitioner && (
                <>
                  <Typography>Selected Practitioner : {initialPractitioner?.name}</Typography>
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
                  locationId={locationId}
                  serviceId={serviceId}
                  practitioner={practitioner}
                  setPractitioner={setPractitioner}
                  practitionerData={practitionerData}
                  setPractitionerData={setPractitionerData}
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
            />
            <Grid item md={12}>
              <Notes onChange={(e) => setNotes(e.target.value)} />
            </Grid>
          </Grid>
        </form>
      </Dialog>
    </>
  );
};
export default RescheduleAppointment;
