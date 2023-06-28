import React, { useEffect, useState } from "react";
import { Button, Divider, Grid, Typography } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { getName, renderSlot } from "@utils/appointment";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import { getDayNameFromDate, isDateInRange } from "@utils/date";
import { getUniqueObjects } from "@utils/appointment";

function AvailabilityTimeSlots({ availabilities, employeeId, selectedDate, selectedSlots, setSelectedSlots }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [uniqueSlotsData, setUniqueSlotsData] = useState({ selectedIdTimeSlots: {}, unSelectedIdTimeSlots: {} });

  const getSelectedPractionerData = () => {
    if (availabilities?.selectedIdTimeSlots?.length) {
      return availabilities.selectedIdTimeSlots.find((e) => e.employeeId === employeeId);
    }
  };

  useEffect(() => {
    const allSelectedSlots = [];
    const allUnSelectedSlots = [];
    const data = [
      {
        values: availabilities?.selectedIdTimeSlots,
        newSlotsList: allSelectedSlots
      },
      {
        values: availabilities?.unSelectedIdTimeSlots,
        newSlotsList: allUnSelectedSlots
      }
    ];
    data.forEach((element) => {
      if (element?.values?.length) {
        element.values.forEach((item) => {
          item.avalabilities.forEach((availabilityData) => {
            availabilityData.timeSlots.forEach((eachSlot) => {
              const selectedDay = getDayNameFromDate(selectedDate).toUpperCase();
              const startDate = new Date(availabilityData.activeFromDate);
              const endDate = new Date(availabilityData.activeEndDate);
              const currentDate = new Date(selectedDate);
              if (
                eachSlot.startTime &&
                eachSlot.endTime &&
                (availabilityData.isCustom
                  ? isDateInRange(currentDate, startDate, endDate)
                  : selectedDay === availabilityData?.dayOfWeek)
              ) {
                element.newSlotsList.push({ ...eachSlot, ...availabilityData, name: getName(item) });
              }
            });
          });
        });
      }
    });

    if (allUnSelectedSlots?.length || allSelectedSlots?.length) {
      setUniqueSlotsData((prev) => ({
        ...prev,
        selectedIdTimeSlots: _.groupBy(
          allSelectedSlots.length > 1 ? getUniqueObjects(allSelectedSlots, ["startTime", "endTime"]) : allSelectedSlots,
          "name"
        ),
        unSelectedIdTimeSlots: _.groupBy(
          allUnSelectedSlots.length > 1
            ? getUniqueObjects(allUnSelectedSlots, ["startTime", "endTime"])
            : allUnSelectedSlots,
          "name"
        )
      }));
    }
  }, [availabilities, selectedDate]);

  const renderTimeSlotButtons = (timeSlot) => {
    if (timeSlot.startTime && timeSlot.endTime) {
      return (
        <Grid item lg={4} key={timeSlot.startTime}>
          <Button
            sx={
              selectedSlots.start === timeSlot.startTime && selectedSlots.end === timeSlot.endTime
                ? AppointmentStyles().activeSlotButton
                : CommonStyleConstants().borderBlueButtonsSmall
            }
            onClick={() => setSelectedSlots({ start: timeSlot.startTime, end: timeSlot.endTime })}
          >
            {renderSlot(timeSlot.startTime)} - {renderSlot(timeSlot.endTime)}{" "}
          </Button>
        </Grid>
      );
    }
  };

  const getNoSlotsMessage = () => {
    return (
      <Typography sx={AppointmentStyles().dateTimeText}>
        {locales[language].NO_SLOTS_AVAILABLE} {getName(getSelectedPractionerData())}
      </Typography>
    );
  };
  return (
    <>
      {Object.keys(uniqueSlotsData?.selectedIdTimeSlots)?.length ? (
        <>
          {Object.keys(uniqueSlotsData.selectedIdTimeSlots).map((item) => {
            return (
              <>
                <Typography sx={AppointmentStyles().dateTimeText}>
                  {locales[language].AVAILABLE_TIME_SLOTS_FOR} {locales[language].YOUR}{" "}
                  {locales[language].SELECTED_PRACTITIONERS} - {item}{" "}
                </Typography>
                {uniqueSlotsData.selectedIdTimeSlots[item]?.length
                  ? uniqueSlotsData.selectedIdTimeSlots[item].map((timeslot) => {
                      return (
                        <Grid container spacing={2} mb={2}>
                          {renderTimeSlotButtons(timeslot)}
                        </Grid>
                      );
                    })
                  : getNoSlotsMessage()}
              </>
            );
          })}
        </>
      ) : (
        getNoSlotsMessage()
      )}{" "}
      {Object.keys(uniqueSlotsData.unSelectedIdTimeSlots)?.length ? (
        <Divider sx={AppointmentStyles().dividerText}>{locales[language].NEED_OTHER_PRACTITIONERS}</Divider>
      ) : (
        ""
      )}
      {/* practitioner recommendations */}
      {Object.keys(uniqueSlotsData?.unSelectedIdTimeSlots)?.length ? (
        <>
          {Object.keys(uniqueSlotsData.unSelectedIdTimeSlots).map((item) => {
            return (
              <>
                <Typography sx={AppointmentStyles().dateTimeText}>
                  {locales[language].AVAILABLE_TIME_SLOTS_FOR} - {item}{" "}
                </Typography>
                {uniqueSlotsData.unSelectedIdTimeSlots[item]?.length
                  ? uniqueSlotsData.unSelectedIdTimeSlots[item].map((timeslot) => {
                      return (
                        <Grid container spacing={2} mb={2}>
                          {renderTimeSlotButtons(timeslot)}
                        </Grid>
                      );
                    })
                  : ""}
              </>
            );
          })}
        </>
      ) : (
        ""
      )}{" "}
    </>
  );
}

export default AvailabilityTimeSlots;
