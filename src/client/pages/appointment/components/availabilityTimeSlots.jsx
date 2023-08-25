import React, { useEffect, useState } from "react";
import { Button, Divider, Grid, Typography, Checkbox, FormGroup, FormControlLabel } from "@mui/material";
import { locales } from "@translations";
import {
  getName,
  getUniqueObjects,
  getSelectedKeyValue,
  renderSlot,
  isSlotSelected,
  isUniquePractitionerTimeSlot,
  removeItemFromArray,
  getServiceBasedOnId
} from "@utils/appointment";
import CommonStyleConstants from "@components/CommonStyleConstants";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import RecurringAppointment from "@pages/appointment/components/recurringAppointment";
import { getDayNameFromDate, isDateInRange, getYearMonthDateFormat } from "@utils/date";
import moment from "moment";
import { setEventRecurringState, popMultiRecurringPayload } from "@redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";
import { APPOINTMENT_CONSTANSTS, REDUX_KEYS } from "@config/app-config";
import { get, isEmpty } from "lodash";
import {
  breakTimingsIntoSlots,
  getTotalServiceDuration,
  isTimeGreaterThanOrEqual,
  sortTimeSlots
} from "@utils/breakTimingsIntoSlots";
import { customFilterForPractitioners } from "@utils/filterPractitioners";

function AvailabilityTimeSlots({
  availabilities,
  selectedDate,
  selectedSlots,
  allTabsPayload,
  setAllTabsPayload,
  selectedCriteria,
  setSelectedSlots,
  selectedStates,
  serviceAddOns,
  timeZone
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [uniqueSlotsData, setUniqueSlotsData] = useState({
    selectedIdTimeSlots: {},
    unSelectedIdTimeSlots: {},
    any: false,
    anyGenderSpecific: false
  });
  const dispatch = useDispatch();
  const [isRecurring, setIsRecurring] = useState(false);
  const [selectedSlotDate, setSelectedSlotDate] = useState();
  const [timesSlot, setTimeSlot] = useState();
  const [timeslotClicked, setTimeslotClicked] = useState(false);
  const multiRecurringPayload = useSelector((state) => state[REDUX_KEYS.APPOINTMENT].multiRecurringPayload);
  const dataDisplay = selectedSlots.find((e) => e.serviceId === selectedCriteria.serviceId)?.serviceId;
  const selectedSlotEmpID = selectedSlots.find((e) => e.serviceId === selectedCriteria.serviceId)?.employeeId;
  const handleCheckboxChange = (event) => {
    setIsRecurring(event.target.checked);
    dispatch(setEventRecurringState({ state: true, data: event.target.checked }));
    if (!event.target.checked) {
      dispatch(popMultiRecurringPayload(selectedCriteria?.serviceId));
    }
  };
  const recurringCheckState = useSelector((state) => state[REDUX_KEYS.APPOINTMENT].recurringCheckState);

  const filteredMultiRecurringPayload = multiRecurringPayload?.data?.filter(
    (item) => item.serviceId === selectedCriteria.serviceId
  );

  const matchSlot = () => {
    if (get(filteredMultiRecurringPayload[0], "employeeId", null) === selectedSlotEmpID) {
      if (
        selectedSlots.find((e) => e.serviceId === selectedCriteria.serviceId)?.timeData?.start ===
          get(filteredMultiRecurringPayload[0].timeSlot, "start", null) &&
        selectedSlots.find((e) => e.serviceId === selectedCriteria.serviceId)?.timeData?.end ===
          get(filteredMultiRecurringPayload[0].timeSlot, "end", null)
      ) {
        setIsRecurring(true);
      } else {
        setIsRecurring(false);
        dispatch(popMultiRecurringPayload(selectedCriteria?.serviceId));
      }
    } else {
      setIsRecurring(true);
      dispatch(popMultiRecurringPayload(selectedCriteria?.serviceId));
    }
  };

  const getSelectedPractionerData = () => {
    return getSelectedKeyValue(allTabsPayload, "", selectedCriteria.serviceId);
  };

  const renderRecurringComponent = (timeSlots, selectedSlots) => {
    let isSelectedTimeSlot = false;
    if (timeSlots?.length) {
      timeSlots.forEach((slot) => {
        if (isSlotSelected(slot, selectedSlots)) {
          isSelectedTimeSlot = true;
          return "";
        }
      });
    }
    return isSelectedTimeSlot;
  };
  const renderRecurringCriteria = () => {
    return (
      <>
        {timeslotClicked && (
          <FormGroup>
            <FormControlLabel
              sx={{
                paddingLeft: "13px",
                marginTop: "14px",
                marginLeft: "0",
                backgroundColor: "#F5F6FA",
                width: "41%",
                ".MuiFormControlLabel-label": {
                  color: "#232429",
                  fontSize: "13px",
                  fontWeight: "600"
                }
              }}
              control={
                <Checkbox
                  disableRipple
                  disableElevation
                  label
                  sx={AppointmentStyles().recurringCheckBox}
                  checked={isRecurring}
                  onChange={handleCheckboxChange}
                />
              }
              label={locales[language].SET_RECURRING}
            />
          </FormGroup>
        )}
        {isRecurring && timeslotClicked && filteredMultiRecurringPayload?.length > 0 ? (
          <RecurringAppointment
            filteredMultiRecurringPayload={filteredMultiRecurringPayload}
            selectedSlotDate={selectedSlotDate}
            timesSlot={timesSlot}
            selectedDate={selectedDate}
            selectedStates={selectedStates}
            selecteSerId={selectedCriteria?.serviceId}
            selectedSlots={selectedSlots}
            selectedSlotEmpID={selectedSlotEmpID}
            timeZone={timeZone}
            allTabsPayload={allTabsPayload}
          />
        ) : (
          isRecurring &&
          timeslotClicked && (
            <RecurringAppointment
              filteredMultiRecurringPayload={filteredMultiRecurringPayload}
              selectedSlotDate={selectedSlotDate}
              timesSlot={timesSlot}
              selectedDate={selectedDate}
              selectedStates={selectedStates}
              selecteSerId={selectedCriteria?.serviceId}
              selectedSlots={selectedSlots}
              selectedSlotEmpID={selectedSlotEmpID}
              timeZone={timeZone}
              allTabsPayload={allTabsPayload}
            />
          )
        )}
      </>
    );
  };

  useEffect(() => {
    if (filteredMultiRecurringPayload?.length) {
      setIsRecurring(true);
      matchSlot();
    }
  }, [filteredMultiRecurringPayload]);

  useEffect(() => {
    if (dataDisplay) {
      setTimeslotClicked(true);
    }
  }, [dataDisplay]);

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
            sortTimeSlots(availabilityData.timeSlots).forEach((eachSlot) => {
              const selectedDay = getDayNameFromDate(selectedDate).toUpperCase();
              const startDate = getYearMonthDateFormat(availabilityData.activeFromDate);
              const endDate = getYearMonthDateFormat(availabilityData.activeEndDate);
              const currentDate = getYearMonthDateFormat(selectedDate);

              if (
                eachSlot.startTime &&
                eachSlot.endTime &&
                (availabilityData.isCustom
                  ? isDateInRange(currentDate, startDate, endDate)
                  : selectedDay === availabilityData?.dayOfWeek)
              ) {
                const selectedServiceId = getSelectedKeyValue(
                  allTabsPayload,
                  item.employeeId,
                  selectedCriteria.serviceId
                );
                const selectedService = getServiceBasedOnId(allTabsPayload, selectedServiceId);
                const totalDuration = getTotalServiceDuration(selectedService, serviceAddOns);

                // filtering selected employee slots to hide overlapped slots with other practitioners in different services
                const employeeSlots = selectedSlots?.length
                  ? selectedSlots.filter((e) => e.serviceId !== selectedCriteria.serviceId)
                  : [];
                const timeSpans = breakTimingsIntoSlots(eachSlot, totalDuration, employeeSlots, item.employeeId);
                if (timeSpans?.length) {
                  timeSpans.forEach((eachItem) => {
                    const slot = {
                      ...eachItem,
                      ...availabilityData,
                      employeeName: getName(item),
                      employeeId: item.employeeId,
                      serviceId: selectedServiceId
                    };
                    /* pushing into the stack only if it is selectedslot for that service or
                     slot which is not overlapping with selected slot with same practitioner */
                    if (
                      (isSlotSelected(slot, selectedSlots) || isUniquePractitionerTimeSlot(slot, selectedSlots)) &&
                      isTimeGreaterThanOrEqual(selectedDate, slot?.startTime)
                    ) {
                      element.newSlotsList.push(slot);
                    }
                  });
                }
              }
            });
          });
        });
      }
    });
    if (allUnSelectedSlots?.length || allSelectedSlots?.length) {
      setUniqueSlotsData((prev) => ({
        ...prev,
        any: availabilities.any,
        anyGenderSpecific: availabilities.anyGenderSpecific,
        selectedIdTimeSlots: _.groupBy(
          allSelectedSlots.length > 1
            ? sortTimeSlots(getUniqueObjects(allSelectedSlots, APPOINTMENT_CONSTANSTS.SLOT_COMPARISION_DATA))
            : allSelectedSlots,
          APPOINTMENT_CONSTANSTS.EMPLOYEE_NAME
        ),
        unSelectedIdTimeSlots: _.groupBy(
          allUnSelectedSlots.length > 1
            ? sortTimeSlots(getUniqueObjects(allUnSelectedSlots, APPOINTMENT_CONSTANSTS.SLOT_COMPARISION_DATA))
            : allUnSelectedSlots,
          APPOINTMENT_CONSTANSTS.EMPLOYEE_NAME
        )
      }));
    }
  }, [selectedSlots, availabilities, selectedDate, selectedCriteria, allTabsPayload, serviceAddOns]);

  function handleSlotSelection(timeSlot, clickValue) {
    setTimeslotClicked(!clickValue);
    setIsRecurring(false);
    let modifiedSlots = selectedSlots?.length ? [...selectedSlots] : [];
    if (!isSlotSelected(timeSlot, modifiedSlots)) {
      const data = moment(new Date(selectedDate)).format("L");
      const SlotDate = {
        year: moment(data).year(),
        month: moment(data).month() + 1,
        date: moment(data).date()
      };
      setTimeSlot(timeSlot);
      setSelectedSlotDate(SlotDate);

      const updatedTimeSlots = allTabsPayload.map((serviceGrp) => {
        if (serviceGrp.serviceGroupId === selectedCriteria.groupId) {
          return {
            ...serviceGrp,
            services: serviceGrp.services.map((eachService) => {
              if (eachService.id === selectedCriteria.serviceId) {
                const timeData = {
                  start: timeSlot.startTime,
                  end: timeSlot.endTime,
                  isRecurring: false,
                  employeeId: timeSlot.employeeId
                };
                if (
                  selectedSlots?.length &&
                  selectedSlots.find((e) => e.serviceId === selectedCriteria.serviceId)?.serviceId
                ) {
                  modifiedSlots = selectedSlots.map((item) => {
                    if (item.serviceId === selectedCriteria.serviceId) {
                      return { ...item, employeeId: timeSlot.employeeId, timeData };
                    } else {
                      return { ...item };
                    }
                  });
                } else {
                  modifiedSlots.push({
                    groupId: serviceGrp.serviceGroupId,
                    serviceId: eachService.id,
                    employeeId: timeSlot.employeeId,
                    timeData
                  });
                }
                return {
                  ...eachService,
                  selectedPractitioner: { id: timeSlot.employeeId, name: timeSlot.employeeName },
                  timeSlots: timeData
                };
              }
              return { ...eachService };
            })
          };
        }
        return { ...serviceGrp };
      });
      setAllTabsPayload(updatedTimeSlots);
    } else {
      modifiedSlots = removeItemFromArray(modifiedSlots, timeSlot);
    }
    setSelectedSlots(modifiedSlots);
  }
  const renderTimeSlotButtons = (timeSlot, index) => {
    if (timeSlot.startTime && timeSlot.endTime) {
      return (
        <Grid item lg={4} key={`${timeSlot.employeeId}-${index}`}>
          <Button
            sx={
              isSlotSelected(timeSlot, selectedSlots)
                ? AppointmentStyles().activeSlotButton
                : CommonStyleConstants().borderBlueButtonsSmall
            }
            onClick={() => handleSlotSelection(timeSlot, isSlotSelected(timeSlot, selectedSlots))}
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
        {locales[language].NO_SLOTS_AVAILABLE} {getSelectedPractionerData()?.name}
      </Typography>
    );
  };
  return (
    <>
      {!isEmpty(uniqueSlotsData?.selectedIdTimeSlots) ? (
        <>
          {customFilterForPractitioners(
            uniqueSlotsData.selectedIdTimeSlots,
            uniqueSlotsData.any || uniqueSlotsData.anyGenderSpecific
          ).map((item) => {
            return (
              <>
                <Typography sx={AppointmentStyles().dateTimeText}>
                  {locales[language].AVAILABLE_TIME_SLOTS_FOR} {locales[language].YOUR}{" "}
                  {locales[language].SELECTED_PRACTITIONERS} - {item?.name}{" "}
                </Typography>
                <Grid container spacing={2} mb={2}>
                  {item.timeSlots?.length
                    ? item.timeSlots.map((timeSlot, index) => {
                        return renderTimeSlotButtons(timeSlot, index);
                      })
                    : getNoSlotsMessage()}
                  <Grid lg={12} md={12}>
                    {renderRecurringComponent(item.timeSlots, selectedSlots) && renderRecurringCriteria()}
                  </Grid>
                </Grid>
              </>
            );
          })}
        </>
      ) : (
        !uniqueSlotsData.any && getNoSlotsMessage()
      )}{" "}
      {!isEmpty(uniqueSlotsData.unSelectedIdTimeSlots) && !uniqueSlotsData.any ? (
        <Divider sx={AppointmentStyles().dividerText}>{locales[language].NEED_OTHER_PRACTITIONERS}</Divider>
      ) : (
        ""
      )}
      {/* practitioner recommendations */}
      {!isEmpty(uniqueSlotsData?.unSelectedIdTimeSlots) ? (
        <>
          {customFilterForPractitioners(
            uniqueSlotsData.unSelectedIdTimeSlots,
            uniqueSlotsData.any || uniqueSlotsData.anyGenderSpecific
          ).map((item) => {
            return (
              <>
                <Typography sx={AppointmentStyles().dateTimeText}>
                  {locales[language].AVAILABLE_TIME_SLOTS_FOR}{" "}
                  {uniqueSlotsData.any ? `${locales[language].YOUR} ${locales[language].SELECTED_PRACTITIONERS} ` : ""}{" "}
                  - {item.name}{" "}
                </Typography>
                <Grid container spacing={2} mb={2}>
                  {item.timeSlots?.length
                    ? item.timeSlots.map((timeSlot, index) => {
                        return renderTimeSlotButtons(timeSlot, index);
                      })
                    : ""}
                  <Grid lg={12} md={12}>
                    {renderRecurringComponent(item.timeSlots, selectedSlots) && renderRecurringCriteria()}
                  </Grid>
                </Grid>
              </>
            );
          })}
        </>
      ) : (
        uniqueSlotsData.any && getNoSlotsMessage()
      )}
    </>
  );
}

export default AvailabilityTimeSlots;
