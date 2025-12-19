import {
  ANY_PRACTITIONER_IDS,
  PRACTITIONER_TYPES,
  PREFERENCES,
  RECURRING_TYPES_V2,
  RECURRING_TYPES_V2_ENUM
} from "@config/app-config";
import { Box, Button, Dialog, Grid, IconButton, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { first as _first, isEmpty } from "lodash";
import { convertDateToUTC, getMomentDate } from "@utils/date";
import { getPractitionersAvailabilities, updateAppointment } from "@redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from 'prop-types';

import Availabilities from "./availabilities";
import Backdrop from "@components/loader";
import CloseIcon from "@mui/icons-material/Close";

import Notes from "@pages/appointment/components/notes";
import Practitioner from "./practitioner";
import ReccuringComponent from "./recurring";
import RescheduleStyles from "./RescheduleStyles";
import SelectDateTime from "./dateTime";
import dialogStyle from "@pages/appointment/AppointmentStyleConstants";
import { encryptData, decryptData } from "@utils/common";
import { findClosestTimeSlot } from "@utils/countDownTimer";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import stepperStyle from "@components/CommonStyleConstants";
import { useForm } from "react-hook-form";
import EmailSettings from "../../components/emailSettings";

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
      addons: [],
      appointmentDate: "",
      appointmentSlot: "",
      serviceId: "",
      locationId: "",
      initialPractitioner: ""
    }
  });

  const { appointmentDate, appointmentSlot, serviceId, locationId, initialPractitioner, addons } = getValues();
  const formRef = useRef();
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const [isLoading, setIsLoading] = useState(false);
  const [isAny, setIsAny] = useState(false);
  const [selectedPractitioner, setSelectedPractitioner] = useState(null);
  const [isEditPractitioner, setIsEditPractitioner] = useState(false);
  const [availabilities, setAvailabilities] = useState([]);
  const [notes, setNotes] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [practitionerData, setPractitionerData] = useState([]);
  const [reccuringData, setReccuringData] = useState(null);
  const [selectedReccuringValues, setSelectedReccuringValues] = useState(null);
  const [emailSettingValues, setEmailSettingValues] = useState({
    sendConfirmation: appointmentDetails?.sendConfirmation ?? true,
    sendReminder: appointmentDetails?.sendReminder ?? true,
  });

  useEffect(() => {
    watch("appointmentDate");
    watch("appointmentSlot");
    watch("selectedTime");
    watch("serviceId");
    watch("locationId");
    watch("addons");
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
      setValue("addons", customerDetails?.serviceDetail?.addons);
      setValue("locationId", appointmentDetails?.locationId);
      setValue("initialPractitioner", practitionerDetails);
      setValue("appointmentDate", getMomentDate(appointmentDetails?.appointmentDate));
      setSelectedPractitioner(practitionerDetails?.id);
      if (customerDetails?.appointmentNotes?.notes) {
        setNotes(decryptData(customerDetails?.appointmentNotes?.notes));
      }
      if (appointmentDetails.recurringType && isRecurringReschedule) {
        setReccuringData({
          recurringType: appointmentDetails.recurringType,
          recurringFrequency: appointmentDetails.recurringFrequency,
          recurringValues: appointmentDetails.recurringValue,
          recurringDates: appointmentDetails.appointmentrecurringDates,
          weekIndex: appointmentDetails.weekIndex
        });
      }
    }
  }, [setValue, appointmentDetails, isRecurringReschedule]);

  useEffect(() => {
    if (
      (selectedPractitioner || (isAny && initialPractitioner?.trainerPref)) &&
      locationId &&
      appointmentDate &&
      appointmentSlot
    ) {
      setAvailabilities({});
      setSelectedTimeSlot(null);
      const modifiedString = ANY_PRACTITIONER_IDS.find((e) => Number(e.id) === Number(selectedPractitioner))?.name;
      const apiPayload = {
        eventTypeId: serviceId,
        eventInstanceId: appointmentDetails?.appointmentId,
        addons: addons?.length ? addons.map((item) => item.id) : [],
        preference:
          (!isAny &&
            (Number(selectedPractitioner) > 0
              ? { type: PREFERENCES.PRACTITIONER, value: Number(selectedPractitioner) }
              : { type: PREFERENCES.GENDER, value: modifiedString })) ||
          null,
        locationId,
        date: convertDateToUTC(appointmentDate, true)
      };
      setIsLoading(true);
      dispatch(getPractitionersAvailabilities(apiPayload))
        .unwrap()
        .then((resp) => {
          const preferenceValue = apiPayload?.preference?.value;
          const trainerPref = initialPractitioner?.trainerPref;
          const modifiedResponse = {
            any: Boolean(!preferenceValue),
            selectedIdTimeSlots: preferenceValue
              ? resp?.result?.filter((e) => [Number(e.employeeId), e.gender].includes(preferenceValue))
              : ([PRACTITIONER_TYPES.ANY, PRACTITIONER_TYPES.REQUEST].includes(trainerPref) && resp?.result) ||
                resp?.result?.filter((e) => [e.gender].includes(PREFERENCES[trainerPref])),
            serviceId: apiPayload.eventTypeId
          };
          setIsLoading(false);
          setAvailabilities(modifiedResponse);
        })
        .catch((err) => {
          setIsLoading(false);
          setAvailabilities([]);
        });
    }
  }, [
    appointmentDate,
    serviceId,
    locationId,
    initialPractitioner,
    isAny,
    appointmentSlot,
    selectedPractitioner,
    addons
  ]);

  const handleEmailSettingChange = (emailSettingName, value) => {
    setEmailSettingValues((prevState) => ({
      ...prevState,
      [emailSettingName]: value,
    }));
  };

  const onSubmit = (data) => {
    const reschedulePayload = {
      appointmentId: appointmentDetails?.appointmentId,
      payload: {
        discountCode: Number(appointmentDetails?.customer?.servicePaymentDetails?.discounts?.discountCodeId) || null,
        applyToSeries: isRecurringReschedule,
        validationOnly: false,
        isRebookEvent: appointmentDetails?.isRebookEvent,
        rescheduledBy: createdBy,
        appointmentNotes: notes ? encryptData(notes) : appointmentDetails?.customer?.appointmentNotes?.notes,
        event: {
          startDate: convertDateToUTC(data.appointmentDate, true),
          startTime: selectedTimeSlot?.startTime,
          employees: [selectedTimeSlot.employeeId]
        },
        sendConfirmation: emailSettingValues?.sendConfirmation,
        sendReminder: emailSettingValues?.sendReminder,
        shopperReference: appointmentDetails?.shopperReference || null
      }
    };
    if (reccuringData) {
      const recurrenceType = {
        type: reccuringData.recurringType,
        typeId: RECURRING_TYPES_V2_ENUM[reccuringData?.recurringType?.replaceAll(" ", "_")],
        values: selectedReccuringValues?.values || []
      };
      if (selectedReccuringValues?.weekIndex) {
        recurrenceType.weekIndex = selectedReccuringValues.weekIndex;
      }
      if (selectedReccuringValues?.startDate) {
        reschedulePayload.payload.event.startDate = convertDateToUTC(selectedReccuringValues.startDate, true);
      }
      reschedulePayload.payload.event.recurrenceType = recurrenceType;
    }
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
                addOns: addons || [],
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
    const isVisible = (selectedPractitioner || isAny) && selectedTimeSlot && appointmentDate;
    return reccuringData?.recurringType && reccuringData?.recurringType !== RECURRING_TYPES_V2.DAILY
      ? isVisible && selectedReccuringValues
      : isVisible;
  };
  return (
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
              {reccuringData && appointmentDate && (
                <ReccuringComponent
                  reccuringData={reccuringData}
                  appointmentDate={appointmentDate}
                  setSelectedReccuringValues={setSelectedReccuringValues}
                />
              )}{" "}
              <Typography mt={2} sx={RescheduleStyles().mainHeading}>
                {locales[language].SELECT_PRACTITIONER}
              </Typography>
              <Typography mt={2} sx={RescheduleStyles().captionSpan}>
                {locales[language].PRACTITIONER_PREF} :{" "}
                <Typography variant="span" sx={RescheduleStyles().captionSpanData}>
                  {initialPractitioner?.trainerPref}
                </Typography>
              </Typography>
              {!isEditPractitioner && (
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
              )}
            </Grid>
            {isLoading && <Backdrop open={isLoading} />}
            <>
              <Grid item md={12}>
                {isEditPractitioner && (
                  <Practitioner
                    control={control}
                    setSelectedPractitioner={setSelectedPractitioner}
                    selectedPractitioner={selectedPractitioner}
                    locationId={locationId}
                    serviceId={serviceId}
                    addons={addons}
                    isAny={isAny}
                    setIsAny={setIsAny}
                    setPractitionerData={setPractitionerData}
                    practitionerData={practitionerData}
                    initialPractitioner={initialPractitioner}
                    clientId={appointmentDetails?.customer?.externalId}
                  />
                )}
              </Grid>
              {(selectedPractitioner || isAny) && (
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
            { 
              !isRecurringReschedule ? 
                <Grid item md={12} sx={{ paddingTop: "20px" }}>
                  <EmailSettings onChange={handleEmailSettingChange} defaultValues={emailSettingValues} />
                </Grid>
              : ""
            }
            <Grid item md={12} sx={{ paddingTop: "20px" }}>
              <Notes
                defaultNotes={decryptData(appointmentDetails?.customer?.appointmentNotes?.notes) || ""}
                onChange={(e) => setNotes(e.target.value)}
                notesValue={notes}
              />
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
  );
};

RescheduleAppointment.propTypes = {
  appointmentDetails: PropTypes.shape({
    appointmentId: PropTypes.number.isRequired,
    isRebookEvent: PropTypes.bool,
    sendConfirmation: PropTypes.bool,
    sendReminder: PropTypes.bool,
    shopperReference: PropTypes.string,
  })
};

export default RescheduleAppointment;
