import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Typography, Box, Button, Grid, Paper, Divider, Chip, CircularProgress } from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import DateCalendarNotes from "./dateCalendarNotes";
import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import leftArrowPurple from "@assets/images/svg/left-arrow-purple.svg";
import rightArrowPurple from "@assets/images/svg/right-arrow-purple.svg";
import calendarIcon from "@assets/images/svg/calendar-icon.svg";
import { getPractitionersAvailabilities } from "@redux/slices/appointmentSlice";
import moment from "moment";
import { getName, renderSlot } from "@utils/appointment";

const SelectDateTime = ({ selectedStates }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [availabilities, setAvailabilities] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const employeeId = 7;

  // const isSkipFirstRun = useRef(true);
  useEffect(() => {
    // if (isSkipFirstRun.current) {
    //   isSkipFirstRun.current = false;
    //   return;
    // }
    setIsLoading(true);
    dispatch(
      getPractitionersAvailabilities({
        selectedIds: [1, 7, 10],
        unselectedIds: [8, 35, 37],
        any: true
      })
    )
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        setAvailabilities(resp);
      })
      .catch((err) => {
        setIsLoading(false);
        setAvailabilities([]);
      });
  }, []);
  const handleAppointmentDate = (value) => {
    setSelectedDate(new Date(value));
  };
  const handleDateChange = (isIncrement) => {
    const date = new Date(selectedDate);
    if (isIncrement) {
      date.setDate(isIncrement ? date.getDate() + 1 : date.getDate() - 1);
    }
    setSelectedDate(date);
  };
  const getSelectedPractionerData = () => {
    if (availabilities?.selectedIdTimeSlots?.length) {
      return availabilities.selectedIdTimeSlots.find((e) => e.employeeId === employeeId);
    }
  };

  const renderTimeSlotButton = (availabilityData) => {
    if ("MONDAY" === availabilityData?.dayOfWeek) {
      return availabilityData?.timeSlots?.length
        ? availabilityData.timeSlots.map((item, index) => {
            return (
              <Grid item lg={4} key={index}>
                <Button sx={CommonStyleConstants().borderBlueButtonsSmall}>
                  {renderSlot(item.startTime)} - {renderSlot(item.endTime)}{" "}
                </Button>
              </Grid>
            );
          })
        : "";
    }
  };
  return (
    <>
      <Box sx={{ margin: "60px" }}>
        <Typography sx={AppointmentStyles().preferenceDialogTitle}>{locales[language].SELECT_TIME}</Typography>
        <Typography sx={AppointmentStyles().selectLocDesc}>{locales[language].SELECT_TIME_TO_CONTINUE}</Typography>
        {isLoading ? (
          <CircularProgress color="primary" size={25} sx={AppointmentStyles().appointmentLoader} />
        ) : (
          <Grid container spacing={2}>
            <Grid item lg={8}>
              <Divider sx={AppointmentStyles().dividerText}>
                <Chip
                  sx={AppointmentStyles().appointmentDateChip}
                  label={
                    <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <img
                        src={leftArrowPurple}
                        style={{ marginLeft: "8px", cursor: "pointer" }}
                        onClick={() => handleDateChange(false)}
                      />
                      <span style={{ display: "flex" }}>
                        <img src={calendarIcon} style={{ marginRight: "8px" }} />
                        <strong> {moment(new Date(selectedDate)).format("D MMMM YYYY")}</strong>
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
              {availabilities?.selectedIdTimeSlots?.length ? (
                <>
                  <Typography sx={AppointmentStyles().dateTimeText}>
                    {locales[language].AVAILABLE_TIME_SLOTS_FOR} {locales[language].YOUR}{" "}
                    {locales[language].SELECTED_PRACTITIONERS} - {getName(getSelectedPractionerData())}{" "}
                  </Typography>
                  <Grid container spacing={2} mb={2}>
                    {getSelectedPractionerData()?.avalabilities?.length ? (
                      getSelectedPractionerData().avalabilities.map((timeslot) => {
                        return renderTimeSlotButton(timeslot);
                      })
                    ) : (
                      <Typography sx={AppointmentStyles().selectLocDesc}>
                        {locales[language].NO_SLOTS_AVAILABLE} {getName(getSelectedPractionerData())}
                      </Typography>
                    )}
                  </Grid>
                </>
              ) : (
                <Typography sx={AppointmentStyles().selectLocDesc}>
                  {locales[language].NO_SLOTS_AVAILABLE} {getName(getSelectedPractionerData())}
                </Typography>
              )}
              <Divider sx={AppointmentStyles().dividerText}>{locales[language].NEED_OTHER_PRACTITIONERS}</Divider>
              {availabilities?.unSelectedIdTimeSlots?.length
                ? availabilities?.unSelectedIdTimeSlots.map((practitioner) => {
                    return (
                      <>
                        <Typography sx={AppointmentStyles().dateTimeText}>
                          {locales[language].AVAILABLE_TIME_SLOTS_FOR} {getName(practitioner)}
                        </Typography>
                        <Grid container spacing={2}>
                          {practitioner.avalabilities.map((item) => {
                            return renderTimeSlotButton(item);
                          })}
                        </Grid>
                      </>
                    );
                  })
                : ""}{" "}
            </Grid>
            <Grid item lg={4}>
              <Paper variant="outlined" sx={AppointmentStyles().paperForDateCalender}>
                <DateCalendarNotes
                  locationId={selectedStates?.location?.id}
                  appointmentDate={selectedDate}
                  handleAppointmentDate={handleAppointmentDate}
                  employeeId={7}
                />
              </Paper>
            </Grid>
          </Grid>
        )}
      </Box>
    </>
  );
};

export default SelectDateTime;
