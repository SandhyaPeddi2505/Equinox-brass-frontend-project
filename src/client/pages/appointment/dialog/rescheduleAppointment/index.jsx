import React, { useState, useRef, useEffect } from "react";
import Practitioner from "./practitioner";
import { Box, Dialog, Grid, IconButton, Typography, Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import stepperStyle from "@components/CommonStyleConstants";
import CloseIcon from "@mui/icons-material/Close";
import Notes from "@pages/appointment/components/notes";
import RescheduleStyles from "./RescheduleStyles";
import { getPractitionersAvailabilities, updateAppointment } from "@redux/slices/appointmentSlice";
import { convertDateToUTC, getYearMonthDateFormat } from "@utils/date";
import { encryptData } from "@utils/common";
import { isEmpty, first as _first } from "lodash";
import Availabilities from "./availabilities";
import { locales } from "@translations";
import Backdrop from "@components/loader";
import { showSnackBar } from "@redux/slices/global";
import SelectDateTime from "./dateTime";
import ReccuringComponent from "./recurring";
import { findClosestTimeSlot } from "@utils/countDownTimer";
import { RECURRING_TYPES_V2 } from "../../../../../../config/app-config";

const RescheduleAppointment = ({
  appointmentDetails,
  isOpen,
  onClose,
  handleAppointmentSuccess,
  setSuccessData,
  isRecurringReschedule
}) => {
  const { handleSubmit, control, getValues, setValue, watch } = useForm({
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
  const [selectedPractitioner, setSelectedPractitioner] = useState(null);
  const [unSelectedPractitioners, setUnSelectedPractitioners] = useState([]);
  const [isEditPractitioner, setIsEditPractitioner] = useState(false);
  const [availabilities, setAvailabilities] = useState([]);
  const [notes, setNotes] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [practitionerData, setPractitionerData] = useState([]);
  const [reccuringData, setReccuringData] = useState(null);
  const [selectedReccuringValues, setSelectedReccuringValues] = useState(null);

  useEffect(() => {
    watch("appointmentDate");
    watch("appointmentSlot");
    watch("selectedTime");
    watch("serviceId");
    watch("locationId");
    watch("initialPractitioner");
  }, []);

  useEffect(() => {
    setValue("appointmentSlot", findClosestTimeSlot());
  }, []);
  useEffect(() => {
    if (!isEmpty(appointmentDetails)) {
      const customerDetails = appointmentDetails?.customer;
      const practitionerDetails = customerDetails?.serviceDetail?.practitioner;
      setValue("serviceId", customerDetails?.serviceDetail?.id);
      setValue("locationId", appointmentDetails?.locationId);
      setValue("initialPractitioner", practitionerDetails);
      setValue("appointmentDate", new Date(getYearMonthDateFormat(_first(practitionerDetails?.timeSlots)?.start)));
      setSelectedPractitioner(practitionerDetails?.id);
      if (appointmentDetails.recurringType && isRecurringReschedule) {
        setReccuringData({
          recurringType:
            appointmentDetails.recurringType === RECURRING_TYPES_V2.DAILY ? "" : appointmentDetails.recurringType,
          recurringFrequency: appointmentDetails.recurringFrequency,
          recurringValues: appointmentDetails.recurringValue,
          recurringDates: appointmentDetails.recurringDates,
          weekIndex: appointmentDetails.weekIndex
        });
      }
    }
  }, [setValue, appointmentDetails, isRecurringReschedule]);

  useEffect(() => {
    if ((selectedPractitioner || unSelectedPractitioners?.length) && locationId && appointmentDate && appointmentSlot) {
      setAvailabilities({});
      setSelectedTimeSlot(null);
      const apiPayload = {
        selectedIds: unSelectedPractitioners?.length
          ? unSelectedPractitioners
          : (Number(selectedPractitioner) > 0 && [Number(selectedPractitioner)]) || [],
        unselectedIds: [],
        any: isAny,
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
        .catch(() => {
          setIsLoading(false);
          setAvailabilities([]);
        });
    }
  }, [appointmentDate, locationId, isAny, appointmentSlot, unSelectedPractitioners, selectedPractitioner]);

  const onSubmit = (data) => {
    const reschedulePayload = {
      appointmentId: appointmentDetails?.appointmentId,
      payload: {
        applyToSeries: isRecurringReschedule,
        validationOnly: false,
        rescheduledBy: createdBy,
        appointmentNotes: notes ? encryptData(notes) : "",
        event: {
          startDate: convertDateToUTC(data.appointmentDate, true),
          startTime: selectedTimeSlot?.startTime,
          employees: [selectedTimeSlot.employeeId]
        }
      }
    };
    if (reccuringData) {
      const recurrenceType = {
        type: appointmentDetails.recurringType,
        values: selectedReccuringValues.values || []
      };
      if (selectedReccuringValues.weekIndex) {
        recurrenceType.weekIndex = selectedReccuringValues.weekIndex;
      }
      if (selectedReccuringValues.startDate) {
        reschedulePayload.payload.event.startDate = convertDateToUTC(selectedReccuringValues.startDate, true);
      }
      reschedulePayload.payload.event.recurrenceType = recurrenceType;
    }
    console.log(reschedulePayload);
    setIsLoading(true);
    dispatch(updateAppointment(reschedulePayload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (resp) {
          const customerDetails = appointmentDetails?.customer;
          const serviceDetails = appointmentDetails?.customer?.serviceDetail;

          setSuccessData({
            customerDetails: { firstName: customerDetails?.firstname, lastName: customerDetails?.lastname },
            services: [
              {
                appointmentDate: reschedulePayload.payload.event.startDate,
                name: serviceDetails.name,
                parentServiceName: appointmentDetails?.parentServiceName,
                isReccuring: false,
                startTime: selectedTimeSlot?.startTime,
                endTime: selectedTimeSlot?.endTime,
                addOns: [],
                practitionerName: selectedTimeSlot?.employeeName
              }
            ]
          });
          handleAppointmentSuccess();
        }
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };
  const isShowSubmitButton = () => {
    const isVisible =
      (selectedPractitioner || unSelectedPractitioners?.length > 0) && selectedTimeSlot && appointmentDate;
    return reccuringData?.recurringType && reccuringData?.recurringType !== RECURRING_TYPES_V2.DAILY
      ? isVisible && selectedReccuringValues
      : isVisible;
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
          <Typography mt={3} sx={RescheduleStyles().mainHeading}>
            {locales[language].RESCHEDULE_APPOINTMENT}
          </Typography>
          <Box sx={stepperStyle().stepperCloseButtonsRight}>
            <IconButton onClick={onClose} aria-label="close">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
        <form onSubmit={handleSubmit(onSubmit)} ref={formRef}>
          <Grid container sx={RescheduleStyles().containerBox}>
            <SelectDateTime control={control} appointmentDate={appointmentDate} />
            <Grid item md={12}>
              <Typography mt={4} sx={RescheduleStyles().mainHeading}>
                {locales[language].SELECT_PRACTITIONER}
              </Typography>
              <Typography mt={2} sx={RescheduleStyles().captionSpan}>
                {locales[language].PRACTITIONER_PREF} :{" "}
                <Typography variant="span" sx={RescheduleStyles().captionSpanData}>
                  {initialPractitioner?.trainerPref}
                </Typography>
              </Typography>
              {!isEditPractitioner && (
                <>
                  <Typography mt={2} sx={RescheduleStyles().captionSpan}>
                    {locales[language].SELECTED_PRACTITIONER} :{" "}
                    <Typography variant="span" sx={RescheduleStyles().captionSpanData}>
                      {initialPractitioner?.name}
                    </Typography>
                    <Typography
                      sx={RescheduleStyles().captionSpanEdit}
                      variant="span"
                      onClick={() => setIsEditPractitioner(true)}
                    >
                      {" "}
                      {locales[language].EDIT}
                    </Typography>
                  </Typography>
                </>
              )}
            </Grid>
            {isLoading && <Backdrop open={isLoading} />}
            {reccuringData && appointmentDate && (
              <ReccuringComponent
                reccuringData={reccuringData}
                appointmentDate={appointmentDate}
                setSelectedReccuringValues={setSelectedReccuringValues}
              />
            )}{" "}
            <>
              <Grid item md={12}>
                {isEditPractitioner && (
                  <Practitioner
                    control={control}
                    setSelectedPractitioner={setSelectedPractitioner}
                    selectedPractitioner={selectedPractitioner}
                    locationId={locationId}
                    serviceId={serviceId}
                    isAny={isAny}
                    setIsAny={setIsAny}
                    setUnSelectedPractitioners={setUnSelectedPractitioners}
                    setPractitionerData={setPractitionerData}
                    practitionerData={practitionerData}
                    initialPractitioner={initialPractitioner}
                  />
                )}
              </Grid>
              {(selectedPractitioner || unSelectedPractitioners?.length > 0) && (
                <Availabilities
                  serviceDetails={appointmentDetails?.customer?.serviceDetail}
                  availabilities={availabilities}
                  appointmentDate={appointmentDate}
                  appointmentSlot={appointmentSlot}
                  selectedTimeSlot={selectedTimeSlot}
                  setSelectedTimeSlot={setSelectedTimeSlot}
                  selectedPractitioner={selectedPractitioner}
                />
              )}
            </>
            <Grid item md={12} sx={{ paddingTop: "20px" }}>
              <Notes onChange={(e) => setNotes(e.target.value)} />
            </Grid>
            <Box mt={3} sx={RescheduleStyles().btnWrapper}>
              {isShowSubmitButton() && (
                <Button sx={RescheduleStyles().proceedButtons} type="submit">
                  {locales[language].RESCHEDULE}
                </Button>
              )}
            </Box>
          </Grid>
        </form>
      </Dialog>
    </>
  );
};
export default RescheduleAppointment;
