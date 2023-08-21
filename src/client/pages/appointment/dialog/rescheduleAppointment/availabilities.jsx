import React, { useEffect, useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { breakTimingsIntoSlots, sortTimeSlots } from "@utils/breakTimingsIntoSlots";
import { getDayNameFromDate, isDateInRange, getYearMonthDateFormat } from "@utils/date";
import { renderSlot } from "@utils/appointment";
import AppointmentStyles from "../../AppointmentStyleConstants";
import CommonStyleConstants from "../../../../components/CommonStyleConstants";

function Availabilities({
  timeSlotDetails,
  appointmentDate,
  serviceDetails,
  appointmentSlot,
  setSelectedTimeSlot,
  selectedTimeSlot
}) {
  const [timeSlots, setTimeSlots] = useState([]);
  const totalDuration = serviceDetails?.totalDuration;

  const isSlotSelected = (slot) => {
    return selectedTimeSlot.startTime === slot.startTime && selectedTimeSlot.endTime === slot.endTime;
  };

  const handleSlotSelection = (slot, isSelected) => {
    setSelectedTimeSlot(isSelected ? {} : slot);
  };

  useEffect(() => {
    if (timeSlotDetails?.length && appointmentDate) {
      let availabilities = [];
      timeSlotDetails.forEach((item) => {
        item.avalabilities.forEach((availabilityData) => {
          sortTimeSlots(availabilityData.timeSlots).forEach((eachSlot) => {
            const selectedDay = getDayNameFromDate(appointmentDate).toUpperCase();
            const startDate = getYearMonthDateFormat(availabilityData.activeFromDate);
            const endDate = getYearMonthDateFormat(availabilityData.activeEndDate);
            const currentDate = getYearMonthDateFormat(appointmentDate);

            if (
              eachSlot.startTime &&
              eachSlot.endTime &&
              (availabilityData.isCustom
                ? isDateInRange(currentDate, startDate, endDate)
                : selectedDay === availabilityData?.dayOfWeek)
            ) {
              const timeSpans = breakTimingsIntoSlots(eachSlot, totalDuration, [], item.employeeId);
              if (timeSpans?.length) {
                timeSpans.forEach((eachItem) => {
                  availabilities.push(eachItem);
                });
              }
            }
          });
        });
      });
      setTimeSlots(availabilities);
    }
  }, [timeSlotDetails, appointmentDate]);

  const isTimeSlotIncluded = (slot, timeSlots) => {
    return false;
  };
  return (
    <>
      {appointmentDate ? (
        !timeSlots?.length ? (
          <Typography>No slots are available for your prefered practitioner on the selected Date</Typography>
        ) : (
          <Grid container>
            {!isTimeSlotIncluded(appointmentSlot, timeSlots) && (
              <Typography>
                The practitioner is not available at the time you requested; however, the fallowing time slots are
                available when your preferred practitioner is
              </Typography>
            )}
            {timeSlots.map((item) => {
              return (
                <Grid item md={4} lg={4}>
                  <Box sx={{ paddingBottom: "10px" }}>
                    <Button
                      sx={
                        isSlotSelected(item)
                          ? AppointmentStyles().activeSlotButton
                          : CommonStyleConstants().borderBlueButtonsSmall
                      }
                      onClick={() => handleSlotSelection(item, isSlotSelected(item))}
                    >
                      {renderSlot(item.startTime)} - {renderSlot(item.endTime)}{" "}
                    </Button>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        )
      ) : (
        ""
      )}
    </>
  );
}

export default Availabilities;
