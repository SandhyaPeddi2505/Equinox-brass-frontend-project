import React, { useEffect, useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import moment from "moment";
import {
  REGEX,
  constants,
  DATE_CONFIG,
  days,
  week,
  months,
  calenderInverval,
  RECURRING_TYPES_V2,
  STATUS_CHECKS
} from "@config/app-config";
import Caution from "@assets/images/svg/caution.svg";
import CheckIN from "@assets/images/svg/checked-in-icon.svg";
import {
  fetcCheckAvailiblityServices,
  setEventRecurringState,
  settRecurringPayload,
  setMultiRecurringPayload,
  popMultiRecurringPayload,
  setMultiRecurringStatusPayload,
  popMultiRecurringStatusPayload
} from "@redux/slices/appointmentSlice";
import { convertDateToUTC, getDayNameFromDate } from "@utils/date";
import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  TextField,
  Typography,
  RadioGroup,
  Radio,
  Select,
  MenuItem,
  Input,
  Button,
  Grid,
  CircularProgress
} from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import {
  daysCheckBoxes,
  getWeekOccurrence,
  getRecurringTypeData,
  renderRecurringText
} from "@utils/recurringAppointment";
import { get as _get, isEmpty, first as _first } from "lodash";
import { getYearMonthDateFormat } from "../../../utils/date";

const RecurringAppointment = ({
  selectedSlots,
  selectedServiceId,
  filteredMultiRecurringPayload,
  selectedSlotDate,
  timesSlot,
  selectedDate,
  selectedStates,
  selectedSlotEmpID,
  allTabsPayload
}) => {
  const dataDisplay = selectedSlots.filter((e) => e.serviceId === selectedServiceId);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [repeatInterval, setRepeatInterval] = useState(constants.DAY);
  const [customInterval, setCustomInterval] = useState(1);
  const [onDayInput, setOnDayInput] = useState(null);
  const [startDate, setStartDate] = useState(new Date(selectedDate));
  const [endDate, setEndDate] = useState(
    new Date(moment(startDate).add(1, "days").format(`${DATE_CONFIG.YEAR_FORMAT} `))
  );
  const [radioValue, setRadioValue] = useState(constants.ONDAY);
  const recurringTypeSelections = _get(_first(filteredMultiRecurringPayload), "recurring.recurring_type_selections");
  const [dayChange, SetDayChange] = useState(
    recurringTypeSelections?.month?.day_of_month?.day ? recurringTypeSelections?.month?.day_of_month?.day : 1
  );
  const [weekChange, SetWeekChange] = useState(
    recurringTypeSelections?.month?.day_of_month?.week ? recurringTypeSelections?.month?.day_of_month?.week : 1
  );
  const [disableOnDay, setDisableOnDay] = useState(false);
  const [disableOnThe, setDisableOnThe] = useState(true);
  const [monthChange, SetMonthChange] = useState(selectedSlotDate?.month);
  const formattedStartDate = moment(startDate).format(`${DATE_CONFIG.YEAR_FORMAT} `);
  const formattedEndDate = endDate ? moment(endDate).format(`${DATE_CONFIG.YEAR_FORMAT} `) : "";
  const [customIntervalError, setCustomIntervalError] = useState(false);
  const [dayInputError, setDayInputError] = useState(false);
  const [monthIntervalError, setMonthIntervalError] = useState(false);
  const [ontheDisabled, setOntheDisabled] = useState(false);
  const [datePickerError, setDatePickerError] = useState(false);
  const [endDateError, setEndDateError] = useState(false);
  const [startValidError, setStartValidError] = useState(false);
  const [endValidError, setEndValidError] = useState(false);
  const [checkboxError, setCheckboxError] = useState(false);
  const [isAvailablity, setIsAvailablity] = useState(true);
  const [selectedWeekDays, setSelectedWeekDays] = useState();
  const [errorString, setErrorString] = useState();
  const [CheckString, setCheckString] = useState();
  const [loading, setIsLoading] = useState(false);
  const daysCheked = daysCheckBoxes;
  const dispatch = useDispatch();
  const [daysCheckBoxesData, setDaysCheckBoxesData] = useState(daysCheked);
  const sixMonthsDates = (date) => moment(date).add(6, "months").toDate();
  const selectedServices = _first(
    _first(allTabsPayload).services.filter((service) => service.id === selectedServiceId)
  );
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const checkFieldsEmpty = () => {
    if (
      !startDate ||
      (repeatInterval !== constants.YEAR && !customInterval) ||
      (repeatInterval === constants.MONTH && radioValue === constants.ONDAY && !onDayInput) ||
      (repeatInterval === constants.MONTH && radioValue === constants.ONTHE && (!weekChange || !dayChange)) ||
      (repeatInterval === constants.YEAR && (!monthChange || !onDayInput)) ||
      !endDate ||
      customIntervalError ||
      dayInputError ||
      monthIntervalError ||
      datePickerError ||
      endDateError ||
      checkboxError
    ) {
      setIsAvailablity(true);
    } else {
      setIsAvailablity(false);
    }
  };
  const [savedPayload, setSavedPayload] = useState(null);

  useEffect(() => {
    checkFieldsEmpty();
  }, [
    startDate,
    repeatInterval,
    customInterval,
    radioValue,
    onDayInput,
    weekChange,
    dayChange,
    monthChange,
    endDate,
    customIntervalError,
    dayInputError,
    monthIntervalError,
    datePickerError,
    endDateError,
    checkboxError
  ]);
  const onLoadRecurringState = () => {
    const onLoadState = {
      serviceId: timesSlot?.serviceId?.length ? timesSlot?.serviceId : selectedServiceId,
      employeeId: timesSlot?.employeeId?.length ? timesSlot?.employeeId : selectedSlotEmpID,
      locationId: selectedStates.location.id,
      timeSlot: {
        start: timesSlot?.length ? timesSlot?.startTime : _first(dataDisplay)?.timeData.start,
        end: timesSlot?.length ? timesSlot?.endTime : _first(dataDisplay)?.timeData.end
      },
      recurring: {
        start: moment(startDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
        end: moment(endDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
        recurring_frequency: customInterval,
        recurring_type: repeatInterval,
        recurring_type_selections: {},
        recurring_type_name: {}
      }
    };
    onLoadState.recurring.recurring_type_selections.day = customInterval;
    onLoadState.recurring.recurring_type_name = RECURRING_TYPES_V2.DAILY;
    onLoadState.recurring.type = STATUS_CHECKS.ERROR;
    dispatch(setMultiRecurringStatusPayload({ state: "success", data: onLoadState }));
  };
  useEffect(() => {
    const filterServiceId = _first(filteredMultiRecurringPayload)?.serviceId;
    if (filterServiceId != selectedServiceId) {
      if (!onDayInput) {
        setOnDayInput(selectedSlotDate?.date);
      }
      onLoadRecurringState();
    }
  }, []);
  useEffect(() => {
    if (filteredMultiRecurringPayload?.length) {
      serviceSelectedData();
    } else {
      setDaysCheckBoxesData([...daysCheckBoxesData]);
    }
  }, [filteredMultiRecurringPayload]);
  const dataWithoutType = (values, key) => {
    const newValues = JSON.parse(JSON.stringify(values));
    if (newValues[key]) {
      delete newValues[key];
    }
    return newValues;
  };
  console.log({ savedPayload });
  const checkPayloadVaried = (keyValuePair, isEndDateNotNeeded) => {
    if (!isEmpty(savedPayload)) {
      const data = {
        ...savedPayload,
        ...keyValuePair
      };
      const modifiedStartDate = convertDateToUTC(getRecurringTypeData(data).startDate, true);
      const nextDate = new Date(modifiedStartDate);
      nextDate?.setDate(nextDate?.getDate() + 1);
      const newRecurringData = {
        ...dataWithoutType(data, "recurring_err_message"),
        start: moment(modifiedStartDate).format(`${DATE_CONFIG.YEAR_FORMAT}`)
      };
      if (!isEndDateNotNeeded) {
        newRecurringData.end = moment(nextDate).format(`${DATE_CONFIG.YEAR_FORMAT}`);
      }
      const payload = {
        serviceId: timesSlot?.serviceId?.length ? timesSlot?.serviceId : selectedServiceId,
        employeeId: timesSlot?.employeeId?.length ? timesSlot?.employeeId : selectedSlotEmpID,
        locationId: selectedStates.location.id,
        timeSlot: {
          start: timesSlot?.length ? timesSlot?.startTime : _first(dataDisplay)?.timeData.start,
          end: timesSlot?.length ? timesSlot?.endTime : _first(dataDisplay)?.timeData.end
        },
        recurring: { ...newRecurringData, type: STATUS_CHECKS.ERROR }
      };
      console.log(savedPayload, payload.recurring);
      if (
        JSON.stringify(dataWithoutType(savedPayload, "type")) !==
        JSON.stringify(dataWithoutType(payload.recurring, "type"))
      ) {
        dispatch(
          setMultiRecurringStatusPayload({
            state: STATUS_CHECKS.ERROR,
            data: payload
          })
        );
        console.log("payload changed");
        setErrorString(null);
        setCheckString(null);
      } else {
        if (payload?.recurring?.recurring_err_message) {
          setErrorString(payload?.recurring?.recurring_err_message);
        } else {
          setCheckString(locales[language].SLOTS);
        }
        dispatch(setMultiRecurringStatusPayload({ state: "success", data: payload }));
        console.log("not changed");
      }
    }
  };
  const serviceSelectedData = () => {
    const firstRecurringData = _first(filteredMultiRecurringPayload)?.recurring;
    console.log({ firstRecurringData });
    if (firstRecurringData) {
      setSavedPayload(firstRecurringData);
      const recurringData = firstRecurringData;
      if (recurringData.type === STATUS_CHECKS.ERROR) {
        setErrorString(recurringData?.recurring_err_message);
        setCheckString(null);
      }
      if (recurringData.type === STATUS_CHECKS.SUCCESS) {
        setCheckString(locales[language].SLOTS);
        setErrorString(null);
      }
      const momentStart = moment(recurringData?.start).format(`${DATE_CONFIG.DATE_FORMAT} `);
      const momentEnd = moment(recurringData?.end).format(`${DATE_CONFIG.DATE_FORMAT} `);
      const recurringSelections = _first(filteredMultiRecurringPayload)?.recurring?.recurring_type_selections;
      const recurrenceType = recurringData?.recurring_type.length ? recurringData?.recurring_type : constants.WEEK;
      setRepeatInterval(recurrenceType);
      // console.log(moment(recurringData.start).isValid(), momentStart, recurringData);
      setStartDate(new Date(momentStart));
      setEndDate(new Date(momentEnd));
      if (recurringData?.recurring_frequency) {
        setCustomInterval(recurringData?.recurring_frequency);
      }
      if (filteredMultiRecurringPayload?.length) {
        const monthData = recurringSelections?.month;
        if (monthData && recurrenceType === constants.MONTH) {
          const monthType = monthData?.day_of_month ? constants.ONTHE : constants.ONDAY;
          setRadioValue(monthType);
          if (monthType === constants.ONTHE) {
            setDisableOnThe(false)
            setDisableOnDay(true);
            if(monthData?.day_of_month?.week){
              SetWeekChange(monthData?.day_of_month?.week);
            }
            if(monthData?.day_of_month?.day){
              SetDayChange(monthData?.day_of_month?.day);
            }
          }
          if (monthType === constants.ONDAY && monthData?.date_of_month) {
            setDisableOnThe(true)
            setDisableOnDay(false);
            setOnDayInput(monthData?.date_of_month);
          }
        }

        let newWeeks = recurringSelections?.week?.length ? recurringSelections?.week : 1;
        newWeeks = Array.isArray(newWeeks) ? newWeeks : [];
        const updatedDaysCheckBoxesData = daysCheckBoxes?.map((day) => ({
          ...day,
          isChecked: newWeeks.includes(day.id)
        }));

        if (updatedDaysCheckBoxesData) {
          setDaysCheckBoxesData(updatedDaysCheckBoxesData);
        } else {
          setDaysCheckBoxesData([...daysCheckBoxesData]);
        }
      } else {
        setDaysCheckBoxesData([...daysCheckBoxesData]);
      }
    }
  };
  const updateStartDateByRecurringCriteria = (typeSelection) => {
    const recurringData = {
      start: moment(startDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
      end: moment(endDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
      recurring_frequency: customInterval,
      ...typeSelection
    };
    const modifiedStartDate = convertDateToUTC(getRecurringTypeData(recurringData).startDate, true);
    checkPayloadVaried(recurringData);
    console.log(modifiedStartDate, "modifiedStartDate");
    setStartDate(new Date(modifiedStartDate));
    handleStartDateChange(new Date(modifiedStartDate), true);
  };

  const handleRepeatIntervalChange = (event) => {
    const value = event.target.value;

    if (value === constants.MONTH) {
      setCustomInterval(1);
      if (radioValue === constants.ONDAY) {
        setDisableOnDay(false);
        setDisableOnThe(true);
      } else if (radioValue === constants.ONTHE) {
        setDisableOnThe(false);
        setDisableOnDay(true);
      }
      selectRecurringCriteriaByStartDate(startDate, radioValue, { recurring_frequency: 1 });
    } else if (value === constants.WEEK) {
      selectRecurringCriteriaByStartDate(startDate, constants.WEEK);
    } else {
      setDaysCheckBoxesData([...daysCheked]);
    }

    setRepeatInterval(value);
  };

  const handelMonthChange = (event) => {
    SetMonthChange(event.target.value);
  };
  const handleOnDayInputChange = (event) => {
    const value = event.target.value;
    const regex = REGEX.ONETOTHIRTYONE;
    if (value === "" || value === null) {
      setDayInputError(true);
      setIsAvailablity(true);
      setOnDayInput(value);
      setOntheDisabled(true);
    } else if (regex.test(value)) {
      setOnDayInput(value);
      setDayInputError(false);
      setIsAvailablity(false);
      setOntheDisabled(false);
      const typeSelection = {
        month: {
          date_of_month: value
        }
      };
      const data = {
        recurring_type: constants.MONTH,
        recurring_type_name: RECURRING_TYPES_V2.DATE_OF_MONTH,
        recurring_type_selections: typeSelection
      };
      updateStartDateByRecurringCriteria(data);
    }
  };
  const handleCustomIntervalChange = (event) => {
    const value = event.target.value;
    if (repeatInterval === constants.MONTH) {
      const regex = REGEX.ONETOSIX;
      if (value === "" || value === null) {
        setCustomIntervalError(true);
        setCustomInterval(value);
        setMonthIntervalError(false);
        setIsAvailablity(true);
      } else if (value > 6) {
        setMonthIntervalError(true);
      } else if (regex.test(value)) {
        checkPayloadVaried({ recurring_frequency: value });
        setCustomInterval(value);
        setCustomIntervalError(false);
        setMonthIntervalError(false);
        setIsAvailablity(false);
      }
    } else {
      const regex = REGEX.ONETONINTYNINE;
      if (value === "" || value === null) {
        setCustomIntervalError(true);
        setCustomInterval(value);
        setIsAvailablity(true);
      } else if (regex.test(value)) {
        checkPayloadVaried({ recurring_frequency: value });
        setCustomInterval(value);
        setCustomIntervalError(false);
        setIsAvailablity(false);
      }
    }
  };

  const handleEndDateChange = (date) => {
    if (!date) {
      setEndDateError(true);
      setIsAvailablity(true);
    } else {
      if (date >= new Date(moment(startDate).add(1, "days").format(`${DATE_CONFIG.YEAR_FORMAT} `))) {
        setEndDateError(false);
        setIsAvailablity(false);
      } else {
        setEndDateError(true);
        setIsAvailablity(true);
        setEndValidError(true);
      }
    }
    setEndDate(date);
    checkPayloadVaried({ end: moment(date).format(`${DATE_CONFIG.YEAR_FORMAT}`) }, true);
  };
  const checkAvailabilityCall = (payload) => {
    const checkAvailabilityPayload = {
      validationOnly: true,
      locationId: payload?.locationId,
      appointmentNotes: "",
      createdBy,
      events: [
        {
          eventTypeId: selectedServiceId,
          serviceProviderPref: selectedServices?.trainerPref,
          addons: selectedServices?.addOns?.length ? selectedServices?.addOns.map((eachItem) => eachItem.id) : [],
          startDate: convertDateToUTC(getRecurringTypeData(payload?.recurring)?.startDate, true),
          startTime: payload?.timeSlot?.start,
          employees: [selectedServices?.selectedPractitioner?.id],
          clients: [
            {
              clientId: payload?.employeeId
            }
          ],
          recurrenceType: getRecurringTypeData(payload?.recurring)?.recurrenceType
        }
      ]
    };
    if (payload?.recurring?.recurring_type_name === RECURRING_TYPES_V2.DAY_OF_MONTH) {
      _first(checkAvailabilityPayload.events).recurrenceType.weekIndex = [
        payload?.recurring?.recurring_type_selections?.month?.day_of_month?.week
      ];
    }

    setIsLoading(true);
    setDaysCheckBoxesData([...daysCheckBoxesData]);
    setSavedPayload(payload?.recurring);
    dispatch(fetcCheckAvailiblityServices(checkAvailabilityPayload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (resp) {
          setCheckString(locales[language].SLOTS);
          payload.recurring.type = STATUS_CHECKS.SUCCESS;
          dispatch(settRecurringPayload({ state: STATUS_CHECKS.SUCCESS, data: payload }));
          dispatch(setMultiRecurringStatusPayload({ state: STATUS_CHECKS.SUCCESS, data: payload }));
          dispatch(setMultiRecurringPayload({ state: STATUS_CHECKS.SUCCESS, data: payload }));
          dispatch(setEventRecurringState({ state: true, data: false }));
          dispatch(
            showSnackBar({
              open: true,
              message: locales[language].SLOTS,
              type: "success"
            })
          );
          setErrorString(null);
        } else {
          if (!isEmpty(resp?.messages)) {
            setErrorString(_get(_first(resp?.messages), "friendlyMessage", null));
          }
        }
      })
      .catch((err) => {
        setIsLoading(false);
        payload.recurring.recurring_err_message = err?.message;
        payload.recurring.type = STATUS_CHECKS.ERROR;
        dispatch(setMultiRecurringStatusPayload({ state: STATUS_CHECKS.ERROR, data: payload }));
        setErrorString(err?.message);
        setCheckString(null);
        setDaysCheckBoxesData([...daysCheckBoxesData]);
      });
  };
  const handleCheckAvailability = () => {
    setDaysCheckBoxesData([...daysCheckBoxesData]);
    dispatch(popMultiRecurringPayload(selectedServiceId));
    dispatch(popMultiRecurringStatusPayload(selectedServiceId));
    const checkedDays = daysCheckBoxesData.filter((checkbox) => checkbox.isChecked).map((checkbox) => checkbox.id);
    const payload = {
      serviceId: timesSlot?.serviceId?.length ? timesSlot?.serviceId : selectedServiceId,
      employeeId: timesSlot?.employeeId?.length ? timesSlot?.employeeId : selectedSlotEmpID,
      locationId: selectedStates.location.id,
      timeSlot: {
        start: timesSlot?.length ? timesSlot?.startTime : _first(dataDisplay)?.timeData.start,
        end: timesSlot?.length ? timesSlot?.endTime : _first(dataDisplay)?.timeData.end
      },
      recurring: {
        start: moment(startDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
        end: moment(endDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
        recurring_frequency: customInterval,
        recurring_type: repeatInterval,
        recurring_type_selections: {},
        recurring_type_name: {}
      }
    };

    if (repeatInterval === constants.DAY) {
      payload.recurring.recurring_type_selections.day = customInterval;
      payload.recurring.recurring_type_name = RECURRING_TYPES_V2.DAILY;
    } else if (repeatInterval === constants.WEEK) {
      payload.recurring.recurring_type_selections.week = selectedWeekDays || checkedDays;
      payload.recurring.recurring_type_name = RECURRING_TYPES_V2.WEEKLY;
    } else if (repeatInterval === constants.MONTH) {
      if (radioValue === constants.ONDAY) {
        payload.recurring.recurring_type_name = RECURRING_TYPES_V2.DATE_OF_MONTH;
        payload.recurring.recurring_type_selections.month = {
          date_of_month: onDayInput
        };
      } else if (radioValue === constants.ONTHE) {
        payload.recurring.recurring_type_name = RECURRING_TYPES_V2.DAY_OF_MONTH;
        payload.recurring.recurring_type_selections.month = {
          day_of_month: {
            week: weekChange,
            day: dayChange
          }
        };
      }
    }
    checkAvailabilityCall(payload);
  };
  const handleDayChange = (event) => {
    SetDayChange(event.target.value);
    const typeSelection = {
      month: {
        day_of_month: {
          week: weekChange,
          day: event.target.value
        }
      }
    };
    const data = {
      recurring_type: constants.MONTH,
      recurring_type_name: RECURRING_TYPES_V2.DAY_OF_MONTH,
      recurring_type_selections: typeSelection
    };
    updateStartDateByRecurringCriteria(data);
  };
  const handleWeekChange = (event) => {
    SetWeekChange(event.target.value);

    const typeSelection = {
      month: {
        day_of_month: {
          week: event.target.value,
          day: dayChange
        }
      }
    };
    const data = {
      recurring_type: constants.MONTH,
      recurring_type_name: RECURRING_TYPES_V2.DAY_OF_MONTH,
      recurring_type_selections: typeSelection
    };
    updateStartDateByRecurringCriteria(data);
  };

  const handleDayCheck = (checkboxName) => {
    setDaysCheckBoxesData((prevData) => {
      const updatedData = prevData?.map((checkboxData) => {
        if (checkboxName === checkboxData.name) {
          checkboxData.isChecked = !checkboxData.isChecked;
        }
        return checkboxData;
      });
      const isAtLeastOneChecked = updatedData.some((checkboxData) => checkboxData.isChecked);
      const filtereId = updatedData.filter((item) => item.isChecked)?.map((item) => item.id);
      setSelectedWeekDays(filtereId);
      const typeSelection = { week: filtereId };
      const data = {
        recurring_type: constants.WEEK,
        recurring_type_name: RECURRING_TYPES_V2.WEEKLY,
        recurring_type_selections: {}
      };
      if (filtereId?.length && isAtLeastOneChecked) {
        data.recurring_type_selections = typeSelection;
        updateStartDateByRecurringCriteria(data);
      }
      if (isAtLeastOneChecked) {
        setIsAvailablity(false);
      } else {
        setIsAvailablity(true);
      }
      setCheckboxError(!isAtLeastOneChecked);

      return updatedData;
    });
  };

  const selectRecurringCriteriaByStartDate = (startDate, recurringType, newValues) => {
    const data = newValues ? { ...newValues } : {};

    if (recurringType === constants.DAY) {
      data.recurring_type = recurringType;
      data.recurring_type_name = RECURRING_TYPES_V2.DAILY;
      data.recurring_type_selections = {
        day: customInterval
      };
    } else if (recurringType === constants.WEEK) {
      const newDaysCheckBoxes = daysCheckBoxes.map((item) => {
        return {
          ...item,
          isChecked: false
        };
      });
      const selectedDay = getDayNameFromDate(startDate);
      const selectedDayIndex = newDaysCheckBoxes.findIndex((e) => e.name.toLowerCase() === selectedDay.toLowerCase());
      if (newDaysCheckBoxes[selectedDayIndex]) {
        newDaysCheckBoxes[selectedDayIndex]["isChecked"] = true;
      }
      setDaysCheckBoxesData([...newDaysCheckBoxes]);
      data.recurring_type = recurringType;
      data.recurring_type_name = RECURRING_TYPES_V2.WEEKLY;
      data.recurring_type_selections = {
        week: newDaysCheckBoxes.filter((e) => e.isChecked)?.map((item) => item.id)
      };
    } else if (recurringType === constants.ONDAY) {
      const date = new Date(moment(startDate).format(DATE_CONFIG.YEAR_FORMAT));
      const day = date.getDate();
      if (day > 0) {
        setOnDayInput(day);
      }
      data.recurring_type = constants.MONTH;
      data.recurring_type_name = RECURRING_TYPES_V2.DATE_OF_MONTH;
      data.recurring_type_selections = {
        month: {
          date_of_month: day
        }
      };
    } else if (recurringType === constants.ONTHE) {
      const dateName = getDayNameFromDate(startDate);
      const index = daysCheckBoxes.findIndex((e) => e.name.toLowerCase() === dateName.toLowerCase());
      SetDayChange(daysCheckBoxes[index]?.id);
      SetWeekChange(getWeekOccurrence(new Date(moment(startDate)), weekChange));
      data.recurring_type = constants.MONTH;
      data.recurring_type_name = RECURRING_TYPES_V2.DAY_OF_MONTH;
      data.recurring_type_selections = {
        month: {
          day_of_month: {
            week: weekChange,
            day: daysCheckBoxes[index]?.id
          }
        }
      };
    }

    setEndDateError(false);
    checkPayloadVaried(data);
  };
  const handleRadioChange = (event) => {
    const selectedValue = event.target.value;
    selectRecurringCriteriaByStartDate(startDate, selectedValue);

    if (selectedValue === constants.ONDAY) {
      setRadioValue(selectedValue);
      setDisableOnThe(true);
      setDisableOnDay(false);
    } else if (selectedValue === constants.ONTHE) {
      setRadioValue(selectedValue);
      setDisableOnDay(true);
      setDisableOnThe(false);
    }
  };

  const renderRadioButtons = () => {
    if (repeatInterval === constants.WEEK) {
      return (
        <>
          <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
            {daysCheckBoxesData?.map((dayCheckBox) => {
              return (
                <>
                  <Checkbox
                    disableRipple
                    disableElevation
                    icon={<img src={dayCheckBox.icon} />}
                    checkedIcon={<img src={dayCheckBox.iconChecked} />}
                    checked={dayCheckBox.isChecked}
                    onChange={() => handleDayCheck(dayCheckBox.name)}
                    disabled={dayCheckBox.readOnly}
                    error={checkboxError}
                    sx={AppointmentStyles().checkBoxStyle}
                  />
                </>
              );
            })}
          </Grid>
          <Grid sx={{ textAlign: "center" }}>
            {checkboxError && (
              <Box sx={{ color: (theme) => theme.palette.error.main }}>{locales[language].DAY_REQUIRED}</Box>
            )}
          </Grid>
        </>
      );
    } else if (repeatInterval === constants.MONTH) {
      return (
        <FormControl sx={{ "&.MuiFormControl-root ": { width: "100%" } }}>
          <FormLabel component="legend"></FormLabel>
          <RadioGroup value={radioValue} onChange={handleRadioChange} sx={{ paddingLeft: "70px" }}>
            <Box sx={{ display: "flex", gap: "57px" }}>
              <FormControlLabel
                value={constants.ONDAY}
                control={<Radio disableRipple disableElevation />}
                label={locales[language].ON}
              />
              <Input
                type="tel"
                value={onDayInput}
                onChange={handleOnDayInputChange}
                placeholder={constants.DAY}
                disabled={disableOnDay || startValidError}
                sx={{ marginRight: "8px", width: "30px", paddingLeft: "10px" }}
              />
            </Box>
            <Box sx={{ color: (theme) => theme.palette.error.main }}>
              {dayInputError ? locales[language].REQUIRED : ""}
            </Box>
            <Box sx={{ display: "flex", gap: "30px" }}>
              <FormControlLabel
                disabled={ontheDisabled || startValidError}
                value={constants.ONTHE}
                control={<Radio disableRipple disableElevation />}
                label={locales[language].ONTHE}
              />
              <FormControl variant="standard">
                <Select value={weekChange} onChange={handleWeekChange} disabled={disableOnThe}>
                  {week?.length > 0 &&
                    week.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl variant="standard">
                <Select value={dayChange} onChange={handleDayChange} disabled={disableOnThe}>
                  {days?.length > 0 &&
                    days?.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          </RadioGroup>
        </FormControl>
      );
    } else if (repeatInterval === constants.YEAR) {
      return (
        <FormControl sx={{ "&.MuiFormControl-root ": { width: "100%" } }}>
          <FormLabel component="legend"></FormLabel>
          <RadioGroup value={radioValue} onChange={handleRadioChange}>
            <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
              <FormControlLabel value={constants.ONDAY} control={<Radio />} label={locales[language].ON} />
              <FormControl>
                <Select value={monthChange} onChange={handelMonthChange} disabled={disableOnDay}>
                  {months?.length > 0 &&
                    months.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <Input type="tel" value={onDayInput} onChange={handleOnDayInputChange} placeholder={constants.DAY} />
            </Box>
            <br></br>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-evenly",
                backgroundColor: (theme) => theme.palette.error.main
              }}
            >
              <FormControlLabel value={constants.ONTHE} control={<Radio />} label={locales[language].ONTHE} />

              <FormControl>
                <Select value={weekChange} onChange={handleWeekChange} disabled={disableOnThe}>
                  {week?.length > 0 &&
                    week.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl>
                <Select value={dayChange} onChange={handleDayChange} disabled={disableOnThe}>
                  {days?.length > 0 &&
                    days.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>

              <FormControl>
                <Select value={monthChange} onChange={handelMonthChange} disabled={disableOnThe}>
                  {months?.length > 0 &&
                    months.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          </RadioGroup>
        </FormControl>
      );
    }
    return null;
  };
  const renderRecurringCriteriaText = () => {
    const selectedWeekDays = daysCheckBoxesData.filter((dayCheckBox) => dayCheckBox.isChecked);

    const selections = {
      day: customInterval,
      week: selectedWeekDays?.length ? selectedWeekDays.map((item) => item.id) : [],
      month: {
        day_of_month: radioValue === constants.ONTHE ? { day: dayChange, week: weekChange } : null,
        date_of_month: onDayInput
      }
    };
    return (
      <Typography>
        {locales[language].OCCURS} {locales[language].EVERY}{" "}
        {renderRecurringText(selections, repeatInterval, customInterval, language)} {locales[language].STARTING}{" "}
        {formattedStartDate} {formattedEndDate && ` ${locales[language].UNTIL}  ${formattedEndDate}`}
      </Typography>
    );
  };
  const handleStartDateChange = (date, isUpdateNotNeeded) => {
    if (!date) {
      setDatePickerError(true);
      setIsAvailablity(true);
      setStartValidError(true);
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date >= today) {
        setDatePickerError(false);
        setIsAvailablity(false);
        setStartValidError(false);
        setEndDateError(false);
      } else {
        setDatePickerError(true);
        setIsAvailablity(true);
        setStartValidError(true);
      }
    }
    setStartDate(date);
    const handelNextDate = new Date(date);
    handelNextDate?.setDate(date?.getDate() + 1);
    setEndDate(handelNextDate);
    if (!isUpdateNotNeeded) {
      const newValues = {
        start: moment(date).format(`${DATE_CONFIG.YEAR_FORMAT}`),
        end: moment(handelNextDate).format(`${DATE_CONFIG.YEAR_FORMAT}`)
      };
      if (repeatInterval === constants.MONTH) {
        selectRecurringCriteriaByStartDate(date, radioValue, newValues);
      } else {
        selectRecurringCriteriaByStartDate(date, repeatInterval, newValues);
      }
    }
  };

  return (
    <Paper variant="outlined" sx={{ backgroundColor: "#fff", borderRadius: "10px", padding: "16px", marginTop: "6px" }}>
      <Typography sx={AppointmentStyles().repeatTypography}>{locales[language].REPEAT}</Typography>
      <Grid container spacing={1}>
        <Grid item lg={3} md={3}>
          <Typography sx={AppointmentStyles().recurringTimeText}>{locales[language].START}</Typography>
        </Grid>
        <Grid item lg={9} md={9}>
          <Box sx={{ paddingLeft: "20px", marginTop: "15px" }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={locales[language].START_DATE}
                value={startDate}
                onChange={(e) => handleStartDateChange(e, false)}
                renderInput={(params) => <TextField {...params} />}
                minDate={new Date()}
                maxDate={sixMonthsDates(new Date())}
                error={datePickerError}
              />
            </LocalizationProvider>

            {datePickerError && (
              <Box sx={{ color: (theme) => theme.palette.error.main }}>
                {startValidError ? locales[language].STARTVALID : locales[language].STARTREQUIRED}
              </Box>
            )}
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Typography
            sx={{
              fontWeight: "400",
              fontSize: "12px",
              color: (theme) => theme.palette.secondary.grey,
              textAlign: "right",
              marginTop: "27px"
            }}
          >
            {locales[language].REPEAT_EVERY}
          </Typography>
        </Grid>
        <Grid item lg={9} md={9}>
          <Box sx={{ paddingLeft: "22px", marginTop: "15px" }}>
            <Input
              type="tel"
              value={customInterval}
              onChange={handleCustomIntervalChange}
              placeholder="Custom Interval"
              sx={{ marginRight: "8px", width: "30px", paddingLeft: "11px" }}
              disabled={repeatInterval === constants.YEAR || startValidError}
              error={customIntervalError}
            />
            <FormControl variant="standard">
              <Select
                disabled={customIntervalError || startValidError}
                value={repeatInterval}
                onChange={handleRepeatIntervalChange}
              >
                {calenderInverval?.length &&
                  calenderInverval?.map((option) => (
                    <MenuItem key={option.label} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
            <Box sx={{ color: (theme) => theme.palette.error.main }}>
              {customIntervalError ? locales[language].REQUIRED : ""}
            </Box>
            <Box sx={{ color: (theme) => theme.palette.error.main }}>
              {monthIntervalError ? locales[language].BETWEENONETOSIX : ""}
            </Box>
          </Box>
        </Grid>
        <Grid item lg={2} md={12}></Grid>
        <Grid item lg={10} md={12}>
          {renderRadioButtons()}
        </Grid>
        <Grid item lg={3} md={3}>
          <Typography sx={AppointmentStyles().recurringTimeText}>{locales[language].END}</Typography>
        </Grid>
        <Grid item lg={9} md={9}>
          <Box sx={{ paddingLeft: "20px", marginTop: "15px" }}>
            <Box>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label={locales[language].END_DATE}
                  value={endDate}
                  onChange={handleEndDateChange}
                  renderInput={(params) => <TextField {...params} />}
                  minDate={startDate}
                  maxDate={sixMonthsDates(new Date())}
                  error={endDateError}
                />
              </LocalizationProvider>
            </Box>
            {endDateError && (
              <Box sx={{ color: (theme) => theme.palette.error.main }}>
                {endValidError ? locales[language].STARTVALID : locales[language].ENDREQUIRED}
              </Box>
            )}
          </Box>
        </Grid>
        <Grid item lg={3} md={12}></Grid>
        <Grid item lg={9} md={12} sx={{ paddingLeft: "20px" }}>
          <Box sx={AppointmentStyles().recurringSelectLine}>{renderRecurringCriteriaText()}</Box>
        </Grid>
        {errorString && (
          <Grid item lg={12} md={12}>
            <Box sx={{ display: "flex", justifyContent: "start" }}>
              <img style={{ marginRight: "8px", textAlign: "center", paddingTop: "12px" }} src={Caution} />
              <Box sx={AppointmentStyles().recurringSelectLine}>{errorString}</Box>
            </Box>
          </Grid>
        )}
        {CheckString && (
          <Grid item lg={12} md={12}>
            <Box sx={{ display: "flex", justifyContent: "start" }}>
              <img style={{ marginLeft: "8px", textAlign: "center", paddingTop: "12px" }} src={CheckIN} />
              <Box sx={AppointmentStyles().recurringSelectLine}>{CheckString}</Box>
            </Box>
          </Grid>
        )}
      </Grid>

      <Box sx={{ textAlign: "end", margin: "8px 0" }}>
        {loading ? (
          <Button
            disableElevation
            variant="contained"
            sx={{
              bgcolor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.contrastText,
              padding: "8px 28px",
              "&:hover": {
                bgcolor: (theme) => theme.palette.button.main
              },
              textTransform: "capitalize"
            }}
            disabled={isAvailablity}
          >
            {locales[language].CHECK_AVAILABILITY}{" "}
            <CircularProgress sx={{ marginLeft: "10px" }} color="inherit" size={16} />
          </Button>
        ) : (
          <Button
            disableElevation
            variant="contained"
            onClick={handleCheckAvailability}
            sx={{
              bgcolor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.contrastText,
              padding: "8px 28px",
              "&:hover": {
                bgcolor: (theme) => theme.palette.button.main
              },
              textTransform: "capitalize"
            }}
            disabled={isAvailablity}
          >
            {locales[language].CHECK_AVAILABILITY}
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default RecurringAppointment;
