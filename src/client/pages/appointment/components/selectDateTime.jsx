import { Box, Chip, Divider, Grid, IconButton, Paper, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { find as _find, first as _first, isEmpty } from "lodash";
import {
  getPractitionersAvailabilities,
  resetMultiRecurringPayload,
  resetMultiRecurringstatusPayload
} from "@redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "../AppointmentStyleConstants";
import AvailabilityTabs from "./availabilityTabs";
import AvailabilityTimeSlots from "./availabilityTimeSlots";
import Backdrop from "@components/loader";
import CloseIcon from "@mui/icons-material/Close";
import { DATE_CONFIG } from "@config/app-config";
import DateCalendarNotes from "./dateCalendarNotes";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import { convertDateToUTC } from "@utils/date";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import { locales } from "@translations";
import moment from "moment";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import { showSnackBar } from "@redux/slices/global";

const SelectDateTime = ({
  selectedStates,
  handleClose,
  serviceSelectionGrouped,
  setAllTabsPayload,
  allTabsPayload,
  selectedSlots,
  setSelectedSlots,
  selectedDate,
  setSelectedDate,
  servicesWithPractitioners,
  setServicesWithPractitioners,
  serviceAddOns,
  defaultCriteria
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCriteria, setSelectedCriteria] = useState({});
  const [availabilities, setAvailabilities] = useState([]);
  const [availabilitiesPayload, setAvailabilitiesPayload] = useState(null);
  const locationId = selectedStates?.location?.id;
  const timeZone = selectedStates?.location?.timeZone;
  useEffect(() => {
    if (defaultCriteria) {
      setSelectedCriteria(defaultCriteria);
    }
  }, [defaultCriteria]);

  // selecting only services which are having practitioners
  useEffect(() => {
    const serviceGroups = [];
    if (serviceSelectionGrouped?.length) {
      serviceSelectionGrouped.forEach((serviceGrp) => {
        const services = [];
        if (serviceGrp.services?.length) {
          serviceGrp.services.forEach((element) => {
            if (element.trainerPref) {
              services.push(element);
            }
          });
        }
        if (services.length) {
          serviceGroups.push({
            ...serviceGrp,
            services
          });
        }
      });
    }
    setServicesWithPractitioners((prev) =>
      prev && JSON.stringify(prev) !== JSON.stringify(serviceGroups) ? serviceGroups : prev
    );
  }, [serviceSelectionGrouped]);

  // for default selection of tabs while naviagting
  useEffect(() => {
    if (servicesWithPractitioners?.length) {
      const serviceGrp = _first(servicesWithPractitioners);
      if (serviceGrp.serviceGroupId) {
        if (serviceGrp.services?.length && _first(serviceGrp.services)) {
          const criteria = {
            serviceId: _first(serviceGrp.services)?.id,
            groupId: serviceGrp.serviceGroupId
          };
          if (!defaultCriteria) {
            setSelectedCriteria((prev) =>
              prev && JSON.stringify(prev) !== JSON.stringify(criteria) ? criteria : prev
            );
          }
        }
      }
    } else {
      setSelectedCriteria({});
    }
  }, [servicesWithPractitioners, defaultCriteria]);

  useEffect(() => {
    if (locationId && !isEmpty(selectedCriteria) && servicesWithPractitioners?.length) {
      let apiPayload;
      servicesWithPractitioners.forEach((serviceGrp) => {
        if (serviceGrp?.serviceGroupId === selectedCriteria.groupId) {
          serviceGrp.services.forEach((service) => {
            if (service?.id === selectedCriteria.serviceId) {
              apiPayload = {
                locationId,
                eventTypeId: selectedCriteria.serviceId,
                preference: service.preference,
                addons: serviceAddOns ? serviceAddOns.filter((e) => e.serviceId === service?.id)?.map((e) => e.id) : []
              };
            }
          });
        }
      });
      if (apiPayload) {
        setAvailabilitiesPayload(apiPayload);
      }
    }
  }, [locationId, selectedCriteria, serviceAddOns, servicesWithPractitioners]);

  const handleCloseDialogHere = () => {
    dispatch(resetMultiRecurringPayload());
    dispatch(resetMultiRecurringstatusPayload());
    handleClose();
  };
  const fetchAvailabilities = (payload) => {
    const apiPayload = JSON.parse(JSON.stringify(payload));
    setIsLoading(true);
    if (apiPayload.anyGenderSpecific) {
      delete apiPayload.anyGenderSpecific;
    }
    dispatch(getPractitionersAvailabilities(apiPayload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        const preferenceValue = apiPayload?.preference?.value;

        const modifiedResponse = {
          any: Boolean(!preferenceValue),
          selectedIdTimeSlots: resp?.result?.filter((e) => [Number(e.employeeId), e.gender].includes(preferenceValue)),
          unSelectedIdTimeSlots: preferenceValue
            ? []
            : resp?.result?.filter((e) => ![Number(e.employeeId), e.gender].includes(preferenceValue))
        };
        setAvailabilities({
          ...modifiedResponse,
          serviceId: apiPayload.eventTypeId,
          anyGenderSpecific: payload.anyGenderSpecific
        });
      })
      .catch((err) => {
        setIsLoading(false);
        setAvailabilities([]);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };

  useEffect(() => {
    if (!isEmpty(availabilitiesPayload) && selectedDate) {
      fetchAvailabilities({ ...availabilitiesPayload, date: convertDateToUTC(selectedDate, true) });
    }
  }, [availabilitiesPayload, selectedDate]);

  const getGroupData = (groupId, serviceId) => {
    setSelectedCriteria({ groupId, serviceId });
  };
  const handleAppointmentDate = (value) => {
    setSelectedDate(value);
    setSelectedSlots([]);
  };
  const handleDateChange = (isIncrement) => {
    const date = moment(selectedDate);
    const newDate = isIncrement ? date.add(1, "day") : date.subtract(1, "day");
    setSelectedDate(newDate?.toDate());
    setSelectedSlots([]);
  };
  const currentDate = moment();

  function shouldDisableDate(date) {
    // disabling date after 6 months from current date
    const currentDate = moment();
    const inputDate = moment(date);
    const maxDate = currentDate.add(6, "months");
    return inputDate.isSame(maxDate, "day");
  }
  const isDisableLeftArrow = moment(selectedDate).isSame(currentDate, "day");
  const isDisableRightArrow = shouldDisableDate(selectedDate);

  return (
    <>
      <Box sx={AppointmentStyles().newAppointmentBox}>
        <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
          <Box>
            <Typography sx={AppointmentStyles().preferenceDialogTitle}>{locales[language].SELECT_TIME}</Typography>
            <Typography sx={AppointmentStyles().selectLocDesc}>{locales[language].SELECT_TIME_TO_CONTINUE}</Typography>
          </Box>
          <IconButton
            aria-label="close"
            color="inherit"
            onClick={handleCloseDialogHere}
            sx={AppointmentStyles().appointmentIconButton}
          >
            <CloseIcon sx={AppointmentStyles().appointmentClose} />
          </IconButton>
        </Box>
        <Grid container spacing={1}>
          <Grid item lg={8}>
            <Divider sx={AppointmentStyles().dividerText}>
              <Chip
                sx={AppointmentStyles().appointmentDateChip}
                label={
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      lineHeight: "19px"
                    }}
                  >
                    <img
                      src={leftArrowPurple}
                      style={{ marginLeft: "8px", cursor: isDisableLeftArrow ? "not-allowed" : "pointer" }}
                      onClick={
                        isDisableLeftArrow
                          ? () => {
                              return;
                            }
                          : () => handleDateChange(false)
                      }
                    />
                    <span style={{ display: "flex" }}>
                      <img src={calendarIcon} style={{ marginRight: "8px" }} />
                      <div style={{ fontSize: "16px", fontWeight: "600" }}>
                        {" "}
                        {moment(new Date(selectedDate)).format(DATE_CONFIG.DATE_MONTH_YEAR_FORMAT)}
                      </div>
                    </span>
                    <img
                      src={rightArrowPurple}
                      style={{ marginRight: "8px", cursor: isDisableRightArrow ? "not-allowed" : "pointer" }}
                      onClick={
                        isDisableRightArrow
                          ? () => {
                              return;
                            }
                          : () => handleDateChange(true)
                      }
                    />
                  </span>
                }
              ></Chip>
            </Divider>
            <div style={{ marginTop: "20px", maxHeight: { xxl: "336px" }, overflow: "auto" }}>
              <AvailabilityTabs
                serviceSelectionGroupedList={servicesWithPractitioners}
                selectedCriteria={selectedCriteria}
                getGroupData={getGroupData}
              />
              {isLoading ? (
                <Backdrop open={isLoading} />
              ) : (
                <AvailabilityTimeSlots
                  availabilities={availabilities}
                  selectedStates={selectedStates}
                  selectedDate={selectedDate}
                  selectedSlots={selectedSlots}
                  selectedCriteria={selectedCriteria}
                  setSelectedSlots={setSelectedSlots}
                  setAllTabsPayload={setAllTabsPayload}
                  allTabsPayload={allTabsPayload}
                  timeZone={timeZone}
                />
              )}
            </div>
          </Grid>
          <Grid item lg={4} sx={{ marginTop: "20px" }}>
            <Paper variant="outlined" sx={AppointmentStyles().paperForDateCalender}>
              <DateCalendarNotes
                locationId={locationId}
                employeeId={
                  selectedSlots?.length &&
                  selectedSlots.find((e) => e.serviceId === selectedCriteria.serviceId)?.employeeId
                }
                appointmentDate={selectedDate}
                handleAppointmentDate={handleAppointmentDate}
              />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default SelectDateTime;
