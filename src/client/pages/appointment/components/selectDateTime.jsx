import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Typography, Box, Grid, Paper, Divider, Chip, IconButton } from "@mui/material";
import { find as _find, first as _first, isEmpty } from "lodash";
import { locales } from "@translations";
import CloseIcon from "@mui/icons-material/Close";
import DateCalendarNotes from "./dateCalendarNotes";
import AppointmentStyles from "../AppointmentStyleConstants";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import { getPractitionersAvailabilities } from "@redux/slices/appointmentSlice";
import AvailabilityTabs from "./availabilityTabs";
import AvailabilityTimeSlots from "./availabilityTimeSlots";
import { getYearMonthDateFormat } from "@utils/date";
import { DATE_CONFIG } from "@config/app-config";
import moment from "moment";
import Backdrop from "@components/loader";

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
  serviceAddOns
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCriteria, setSelectedCriteria] = useState({});
  const [availabilities, setAvailabilities] = useState([]);
  const [availabilitiesPayload, setAvailabilitiesPayload] = useState({});
  const locationId = selectedStates?.location?.id;
  // selecting only services which are having practitioners
  useEffect(() => {
    const serviceGroups = [];
    if (serviceSelectionGrouped?.length) {
      serviceSelectionGrouped.forEach((serviceGrp) => {
        const services = [];
        if (serviceGrp.services?.length) {
          serviceGrp.services.forEach((element) => {
            if (element.trainerPref) {
              const addOns = serviceAddOns?.length ? serviceAddOns.filter((e) => e.serviceId === element.id) : [];
              services.push({ ...element, addOns });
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
    setServicesWithPractitioners(serviceGroups);
  }, [serviceSelectionGrouped, serviceAddOns]);

  // for default selection of tabs while naviagting
  useEffect(() => {
    if (servicesWithPractitioners?.length) {
      const serviceGrp = _first(servicesWithPractitioners);
      if (serviceGrp.serviceGroupId) {
        if (serviceGrp.services?.length && _first(serviceGrp.services)) {
          setSelectedCriteria({
            serviceId: _first(serviceGrp.services)?.id,
            groupId: serviceGrp.serviceGroupId
          });
        }
      }
    } else {
      setSelectedCriteria({});
    }
  }, [servicesWithPractitioners]);

  useEffect(() => {
    if (locationId && !isEmpty(selectedCriteria)) {
      const apiPayload = {
        selectedIds: [],
        unselectedIds: null,
        any: false
      };
      servicesWithPractitioners.forEach((serviceGrp) => {
        if (serviceGrp?.serviceGroupId === selectedCriteria.groupId) {
          serviceGrp.services.forEach((service) => {
            if (service?.id === selectedCriteria.serviceId) {
              if (service.practitioner?.id > 0) {
                apiPayload.selectedIds.push(service.practitioner.id);
              } else if (service.selectedAnyIds?.length) {
                apiPayload.anyGenderSpecific = service.practitioner.trainerPref;
                service.selectedAnyIds.forEach((item) => {
                  apiPayload.selectedIds.push(item.id);
                });
              } else {
                apiPayload.any = true;
              }
              apiPayload.unselectedIds = service.unSelectedIds?.length
                ? service.unSelectedIds.map((item) => item.id)
                : [];
              apiPayload.locationId = locationId;
              setAvailabilitiesPayload(apiPayload);
            }
          });
        }
      });
    }
  }, [locationId, selectedCriteria]);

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
        setAvailabilities({ ...resp, anyGenderSpecific: payload.anyGenderSpecific });
      })
      .catch((err) => {
        setIsLoading(false);
        setAvailabilities([]);
      });
  };

  useEffect(() => {
    if (!isEmpty(availabilitiesPayload)) {
      fetchAvailabilities({ ...availabilitiesPayload, selectedDate: getYearMonthDateFormat(selectedDate) });
    }
  }, [availabilitiesPayload, selectedDate]);

  const getGroupData = (groupId, serviceId) => {
    setSelectedCriteria({ groupId, serviceId });
  };
  const handleAppointmentDate = (value) => {
    setSelectedDate(new Date(value));
    setSelectedSlots([]);
  };
  const handleDateChange = (isIncrement) => {
    const date = new Date(selectedDate);
    date.setDate(isIncrement ? date.getDate() + 1 : date.getDate() - 1);
    setSelectedDate(date);
    setSelectedSlots([]);
  };

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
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
            onClick={handleClose}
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
                      style={{ marginLeft: "8px", cursor: "pointer" }}
                      onClick={() => handleDateChange(false)}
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
                      style={{ marginRight: "8px", cursor: "pointer" }}
                      onClick={() => handleDateChange(true)}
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
                isLoading={isLoading}
              />

              <AvailabilityTimeSlots
                availabilities={availabilities}
                selectedStates={selectedStates}
                selectedDate={selectedDate}
                selectedSlots={selectedSlots}
                selectedCriteria={selectedCriteria}
                setSelectedSlots={setSelectedSlots}
                setAllTabsPayload={setAllTabsPayload}
                allTabsPayload={allTabsPayload}
              />
            </div>
          </Grid>
          <Grid item lg={4} sx={{ marginTop: "20px" }}>
            <Paper variant="outlined" sx={AppointmentStyles().paperForDateCalender}>
              <DateCalendarNotes
                locationId={selectedStates?.location?.id}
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
