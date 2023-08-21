import React, { useEffect, useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { breakTimingsIntoSlots, sortTimeSlots } from "@utils/breakTimingsIntoSlots";
import { getDayNameFromDate, isDateInRange, getYearMonthDateFormat } from "@utils/date";
import { getUniqueObjects, renderSlot } from "@utils/appointment";
import AppointmentStyles from "../../AppointmentStyleConstants";
import CommonStyleConstants from "../../../../components/CommonStyleConstants";
import { customFilterForPractitioners } from "@utils/filterPractitioners";

function Availabilities({
  timeSlotDetails,
  appointmentDate,
  serviceDetails,
  appointmentSlot,
  setSelectedTimeSlot,
  selectedTimeSlot
}) {
  const [uniqueTimeSlots, setUniqueTimeSlots] = useState([]);
  const totalDuration = serviceDetails?.totalDuration;

  const isSlotSelected = (slot) => {
    return selectedTimeSlot.startTime === slot.startTime && selectedTimeSlot.endTime === slot.endTime;
  };

  const handleSlotSelection = (slot, isSelected) => {
    setSelectedTimeSlot(isSelected ? {} : slot);
  };

  useEffect(() => {
    let availabilities = [];
    if (timeSlotDetails?.length && appointmentDate) {
      const data = [
        {
          values: timeSlotDetails?.selectedIdTimeSlots,
          newSlotsList: availabilities
        }
      ];
      data.forEach((element) => {
        if (element?.values?.length) {
          element.values.forEach((item) => {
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
                      element.newSlotsList.push(eachItem);
                    });
                  }
                }
              });
            });
          });
        }
      });
      setUniqueTimeSlots(sortTimeSlots(getUniqueObjects(availabilities, ["startTime", "endTime"])));
    }
  }, [timeSlotDetails, appointmentDate]);

  const isTimeSlotIncluded = (slot, timeSlots) => {
    return false;
  };
  return (
    <>
      {appointmentDate ? (
        !uniqueTimeSlots?.length ? (
          <Typography>No slots are available for your prefered practitioner on the selected Date</Typography>
        ) : (
          <Grid container>
            {!isTimeSlotIncluded(appointmentSlot, uniqueTimeSlots) && (
              <Typography>
                The practitioner is not available at the time you requested; however, the fallowing time slots are
                available when your preferred practitioner is
              </Typography>
            )}
            <>
              {customFilterForPractitioners(timeSlotDetails.selectedIdTimeSlots, false).map((item) => {
                return (
                  <>
                    <Typography sx={AppointmentStyles().dateTimeText}>
                      {locales[language].AVAILABLE_TIME_SLOTS_FOR} {locales[language].YOUR}{" "}
                      {locales[language].SELECTED_PRACTITIONERS} - {item?.name}{" "}
                    </Typography>
                    <Grid container spacing={2} mb={2}>
                      {item.timeSlots?.length
                        ? item.timeSlots.map((timeSlot, index) => {
                            return (
                              <Grid item md={4} lg={4}>
                                <Box sx={{ paddingBottom: "10px" }}>
                                  <Button
                                    sx={
                                      isSlotSelected(timeSlot)
                                        ? AppointmentStyles().activeSlotButton
                                        : CommonStyleConstants().borderBlueButtonsSmall
                                    }
                                    onClick={() => handleSlotSelection(timeSlot, isSlotSelected(timeSlot))}
                                  >
                                    {renderSlot(timeSlot.startTime)} - {renderSlot(timeSlot.endTime)}{" "}
                                  </Button>
                                </Box>
                              </Grid>
                            );
                          })
                        : ""}
                    </Grid>
                  </>
                );
              })}
            </>
          </Grid>
        )
      ) : (
        ""
      )}
    </>
  );
}

export default Availabilities;
