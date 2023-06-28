import React, { useEffect, useState } from "react";
import { Button, Divider, Grid, Typography } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { getName, renderSlot } from "@utils/appointment";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import { getDayNameFromDate, isDateInRange } from "@utils/date";
import { element } from "prop-types";
import { getUniqueSlots } from "../../../utils/appointment";

function AvailabilityTimeSlots({ availabilities, employeeId, selectedDate, selectedSlots, setSelectedSlots }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [uniqueSlotsData, setUniqueSlotsData] = useState({ selectedIdTimeSlots: [], unSelectedIdTimeSlots: [] });

  const getSelectedPractionerData = () => {
    if (availabilities?.selectedIdTimeSlots?.length) {
      return availabilities.selectedIdTimeSlots.find((e) => e.employeeId === employeeId);
    }
  };

  useEffect(() => {
    let selectedPractitionerSlots = [],
      unSelectedPractitionerSlots = [];
    const data = [
      {
        values: availabilities?.selectedIdTimeSlots,
        newSlotsList: selectedPractitionerSlots
      },
      {
        values: availabilities?.unSelectedIdTimeSlots,
        newSlotsList: unSelectedPractitionerSlots
      }
    ];
    data.forEach((element) => {
      if (element?.values?.length) {
        element.values.forEach((item) => {
          item.avalabilities.forEach((availabilityData) => {
            if (
              availabilityData.isCustom
                ? renderCustomAvailability(availabilityData)
                : renderStandardAvailability(availabilityData)
            ) {
              getUniqueSlots(availabilityData.timeSlots, element.newSlotsList, item);
            }
          });
        });
      }
    });

    setUniqueSlotsData((prev) => ({
      ...prev,
      unSelectedIdTimeSlots: unSelectedPractitionerSlots,
      selectedIdTimeSlots: selectedPractitionerSlots
    }));
  }, [availabilities]);

  const renderTimeSlotButtons = (availabilityData) => {
    return availabilityData?.timeSlots?.length
      ? availabilityData.timeSlots.map((item) => {
          if (item.startTime && item.endTime) {
            return (
              <Grid item lg={4} key={item.startTime}>
                <Button
                  sx={
                    selectedSlots.start === item.startTime && selectedSlots.end === item.endTime
                      ? AppointmentStyles().activeSlotButton
                      : CommonStyleConstants().borderBlueButtonsSmall
                  }
                  onClick={() => setSelectedSlots({ start: item.startTime, end: item.endTime })}
                >
                  {renderSlot(item.startTime)} - {renderSlot(item.endTime)}{" "}
                </Button>
              </Grid>
            );
          }
        })
      : "";
  };
  const renderCustomAvailability = (availabilityData) => {
    const startDate = new Date(availabilityData.activeFromDate);
    const endDate = new Date(availabilityData.activeEndDate);
    const currentDate = new Date(selectedDate);
    if (isDateInRange(currentDate, startDate, endDate) && renderTimeSlotButtons(availabilityData)) {
      return renderTimeSlotButtons(availabilityData);
    }
  };

  const renderStandardAvailability = (availabilityData) => {
    const selectedDay = getDayNameFromDate(selectedDate).toUpperCase();
    if (selectedDay === availabilityData?.dayOfWeek && renderTimeSlotButtons(availabilityData)) {
      return renderTimeSlotButtons(availabilityData);
    }
  };

  const getNoSlotsMessage = () => {
    return (
      <Typography sx={AppointmentStyles().dateTimeText}>
        {locales[language].NO_SLOTS_AVAILABLE} {getName(getSelectedPractionerData())}
      </Typography>
    );
  };
  console.log(getSelectedPractionerData().avalabilities);
  return (
    <>
      {availabilities?.selectedIdTimeSlots?.length ? (
        <>
          {uniqueSlotsData?.selectedIdTimeSlots?.length ? (
            <>
              <Typography sx={AppointmentStyles().dateTimeText}>
                {locales[language].AVAILABLE_TIME_SLOTS_FOR} {locales[language].YOUR}{" "}
                {locales[language].SELECTED_PRACTITIONERS} - {getName(getSelectedPractionerData())}{" "}
              </Typography>
              <Grid container spacing={2} mb={2}>
                {getSelectedPractionerData()?.avalabilities?.length
                  ? getSelectedPractionerData().avalabilities.map((timeslot) => {
                      if (timeslot.isCustom) {
                        return renderCustomAvailability(timeslot);
                      }
                      return renderStandardAvailability(timeslot);
                    })
                  : getNoSlotsMessage()}
              </Grid>
            </>
          ) : (
            getNoSlotsMessage()
          )}
        </>
      ) : (
        getNoSlotsMessage()
      )}
      {uniqueSlotsData?.unSelectedIdTimeSlots?.length ? (
        <Divider sx={AppointmentStyles().dividerText}>{locales[language].NEED_OTHER_PRACTITIONERS}</Divider>
      ) : (
        ""
      )}
      {/* practitioner recommendations */}
      {uniqueSlotsData.unSelectedIdTimeSlots?.length && availabilities?.unSelectedIdTimeSlots?.length
        ? availabilities?.unSelectedIdTimeSlots.map((practitioner) => {
            if (uniqueSlotsData.unSelectedIdTimeSlots.findIndex((e) => e.name === getName(practitioner)) !== -1) {
              return (
                <>
                  <Typography sx={AppointmentStyles().dateTimeText}>
                    {locales[language].AVAILABLE_TIME_SLOTS_FOR} {getName(practitioner)}
                  </Typography>
                  <Grid container spacing={2}>
                    {practitioner.avalabilities.map((timeslot) => {
                      if (timeslot.isCustom) {
                        return renderCustomAvailability(timeslot);
                      }
                      return renderStandardAvailability(timeslot);
                    })}
                  </Grid>
                </>
              );
            }
          })
        : ""}{" "}
    </>
  );
}

export default AvailabilityTimeSlots;
