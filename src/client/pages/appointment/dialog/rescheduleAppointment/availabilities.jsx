import React, { useEffect, useState } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { sortTimeSlots } from "@utils/breakTimingsIntoSlots";
import { getUniqueObjects, getName, renderSlot } from "@utils/appointment";
import AppointmentStyles from "../../AppointmentStyleConstants";
import { customFilterForPractitioners } from "@utils/filterPractitioners";
import { APPOINTMENT_CONSTANSTS, DATE_CONFIG } from "@config/app-config";
import { isEmpty, first as _first } from "lodash";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import RescheduleStyles from "./RescheduleStyles";
import moment from "moment";

function Availabilities({
  availabilities,
  appointmentDate,
  appointmentSlot,
  setSelectedTimeSlot,
  selectedTimeSlot,
  serviceDetails
}) {
  const [uniqueTimeSlots, setUniqueTimeSlots] = useState(null);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const scheduledSlot = _first(serviceDetails?.practitioner?.timeSlots);
  const isSlotSelected = (slot) => {
    return (
      selectedTimeSlot?.startTime === slot.startTime &&
      selectedTimeSlot?.endTime === slot.endTime &&
      selectedTimeSlot?.employeeId === slot.employeeId
    );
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
        element.values.forEach((availabilityData) => {
          sortTimeSlots(availabilityData.timeSlots).forEach((eachSlot) => {
            const scheduledStartTime = `${moment(appointmentDate).format(DATE_CONFIG.YEAR_DATE_FORMAT)} ${
              eachSlot.startTime
            }:00.0`;
            const scheduledEndTime = `${moment(appointmentDate).format(DATE_CONFIG.YEAR_DATE_FORMAT)} ${
              eachSlot.endTime
            }:00.0`;
            if (scheduledSlot.start !== scheduledStartTime && scheduledSlot.end !== scheduledEndTime) {
              element.newSlotsList.push({
                ...eachSlot,
                serviceId: availabilities.serviceId,
                employeeName: getName(availabilityData),
                employeeId: availabilityData.employeeId
              });
            }
          });
        });
      }
    });
    if (allSelectedSlots?.length) {
      setUniqueTimeSlots({
        selectedIdTimeSlots: _.groupBy(
          allSelectedSlots.length > 1
            ? sortTimeSlots(getUniqueObjects(allSelectedSlots, APPOINTMENT_CONSTANSTS.SLOT_COMPARISION_DATA))
            : allSelectedSlots,
          APPOINTMENT_CONSTANSTS.EMPLOYEE_NAME
        )
      });
    } else {
      setUniqueTimeSlots(null);
    }
  }, [availabilities, appointmentDate, scheduledSlot]);

  const isTimeSlotIncluded = (slotSelected, timeSlots) => {
    const selectedIdTimeSlots = timeSlots.selectedIdTimeSlots;
    for (const employeeName in selectedIdTimeSlots) {
      const timeSlots = selectedIdTimeSlots[employeeName];
      const foundTimeSlot = timeSlots.find((slot) => {
        const startTime = slot.startTime;
        const endTime = slot.endTime;
        return slotSelected >= startTime && slotSelected <= endTime;
      });
      return Boolean(foundTimeSlot);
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
