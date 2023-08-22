import React, { useEffect, useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { breakTimingsIntoSlots, sortTimeSlots } from "@utils/breakTimingsIntoSlots";
import { getDayNameFromDate, isDateInRange, getYearMonthDateFormat } from "@utils/date";
import { getUniqueObjects, getName, renderSlot } from "@utils/appointment";
import AppointmentStyles from "../../AppointmentStyleConstants";
import CommonStyleConstants from "../../../../components/CommonStyleConstants";
import { customFilterForPractitioners } from "@utils/filterPractitioners";
import { APPOINTMENT_CONSTANSTS } from "@config/app-config";
import { isEmpty } from "lodash";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import RescheduleStyles from "./RescheduleStyles";

function Availabilities({
  availabilities,
  appointmentDate,
  serviceDetails,
  appointmentSlot,
  setSelectedTimeSlot,
  selectedTimeSlot,
  selectedPractitioner
}) {
  const [uniqueTimeSlots, setUniqueTimeSlots] = useState(null);
  const totalDuration = serviceDetails?.totalDuration;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const isSlotSelected = (slot) => {
    return selectedTimeSlot?.startTime === slot.startTime && selectedTimeSlot?.endTime === slot.endTime;
  };

  const handleSlotSelection = (slot, isSelected) => {
    setSelectedTimeSlot(isSelected ? null : slot);
  };

  useEffect(() => {
    const allSelectedSlots = [];
    const data = [
      {
        values: availabilities?.selectedIdTimeSlots,
        newSlotsList: allSelectedSlots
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
                    element.newSlotsList.push({
                      ...eachItem,
                      employeeName: getName(item),
                      employeeId: item.employeeId
                    });
                  });
                }
              }
            });
          });
        });
      }
    });
    if (allSelectedSlots?.length) {
      setUniqueTimeSlots({
        selectedIdTimeSlots: _.groupBy(
          allSelectedSlots.length > 1
            ? sortTimeSlots(getUniqueObjects(allSelectedSlots, ["startTime", "endTime"]))
            : allSelectedSlots,
          APPOINTMENT_CONSTANSTS.EMPLOYEE_NAME
        )
      });
    } else {
      setUniqueTimeSlots(null);
    }
  }, [availabilities]);

  const isTimeSlotIncluded = (slotSelected, timeSlots) => {
    const selectedIdTimeSlots = timeSlots.selectedIdTimeSlots;
    for (const employeeName in selectedIdTimeSlots) {
      const timeSlots = selectedIdTimeSlots[employeeName];
      const foundTimeSlot = timeSlots.find((slot) => {
        const startTime = slot.startTime;
        const endTime = slot.endTime;
        return slotSelected >= startTime && slotSelected <= endTime;
      });

      if (foundTimeSlot) {
        return true;
      }
    }
    return false;
  };

  return (
    <>
      {(appointmentDate && appointmentSlot && !uniqueTimeSlots && isEmpty(uniqueTimeSlots?.selectedIdTimeSlots) && (
        <Typography mt={3} sx={RescheduleStyles().warningText}>
          {locales[language].NO_SLOTS}
        </Typography>
      )) ||
        (uniqueTimeSlots && !isEmpty(uniqueTimeSlots?.selectedIdTimeSlots) && (
          <Grid container>
            {!isTimeSlotIncluded(appointmentSlot, uniqueTimeSlots) && !isEmpty(appointmentSlot) ? (
              <Typography mt={3} sx={RescheduleStyles().warningText}>
                {locales[language].PREFERED_PRACTITIONER_SLOTS}
              </Typography>
            ) : (
              ""
            )}
            <>
              {customFilterForPractitioners(uniqueTimeSlots.selectedIdTimeSlots, false).map((item) => {
                return (
                  <>
                    <Typography sx={AppointmentStyles().dateTimeText}>
                      {locales[language].AVAILABLE_TIME_SLOTS_FOR} {locales[language].YOUR}{" "}
                      {locales[language].SELECTED_PRACTITIONERS} - {item?.name}{" "}
                    </Typography>
                    <Grid container spacing={2}>
                      {item.timeSlots?.length
                        ? item.timeSlots.map((timeSlot) => {
                            return (
                              <Grid key={timeSlot.startTime} item md={4} lg={4}>
                                <Box>
                                  <Button
                                    sx={
                                      isSlotSelected(timeSlot)
                                        ? RescheduleStyles().activeSlotButton
                                        : RescheduleStyles().borderBlueButtonsSmall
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
        ))}
    </>
  );
}

export default Availabilities;
