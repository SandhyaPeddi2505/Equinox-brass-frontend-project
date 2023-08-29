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
import { daysCheckBoxes, getWeekdayOrderInMonth } from "@utils/recurringAppointment";
import { get as _get, isEmpty, first as _first } from "lodash";
import { REDUX_KEYS } from "@config/app-config";
import { getRecurringTypeData } from "@utils/recurringAppointment";

const RecurringAppointment = ({
  selectedSlots,
  selecteSerId,
  filteredMultiRecurringPayload,
  selectedSlotDate,
  timesSlot,
  selectedDate,
  selectedStates,
  selectedSlotEmpID,
  timeZone,
  allTabsPayload
}) => {
  const dataDisplay = selectedSlots.filter((e) => e.serviceId === selecteSerId);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [repeatInterval, setRepeatInterval] = useState(constants.DAY);
  const [customInterval, setCustomInterval] = useState(1);
  const [onDayInput, setOnDayInput] = useState(selectedSlotDate?.date);
  const [startDate, setStartDate] = useState(new Date(selectedDate));
    // const nextDate = new Date(startDate);
  // nextDate?.setDate(startDate?.getDate() + 1);
  const [endDate, setEndDate] = useState(new Date(moment(startDate).add(1, 'days').format(`${DATE_CONFIG.YEAR_FORMAT} `)));
  const [radioValue, setRadioValue] = useState(constants.ONDAY);
  const recurringTypeSelections = _get(_first(filteredMultiRecurringPayload), "recurring.recurring_type_selections");
  const [dayChange, SetDayChange] = useState(
    recurringTypeSelections?.month?.day_of_month?.day ? recurringTypeSelections?.month?.day_of_month?.day : 1
  );
  const [weekChange, SetWeekChange] = useState(
    recurringTypeSelections?.month?.day_of_month?.week ? recurringTypeSelections?.month?.day_of_month?.week : 1
  );
  const [selectedWeekChange, SetselectedWeekChange] = useState("First");
  const [selectedDayChange, SetselectedDayChange] = useState("Monday");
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
  const selectedServices = _first(_first(allTabsPayload).services.filter((service) => service.id === selecteSerId));
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const multiRecurringWithStatusPayload = useSelector(
    (state) => state[REDUX_KEYS.APPOINTMENT].multiRecurringWithStatusPayload
  );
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
      serviceId: timesSlot?.serviceId?.length ? timesSlot?.serviceId : selecteSerId,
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
    if (filterServiceId != selecteSerId) {
      onLoadRecurringState();
    }
  }, []);
  useEffect(() => {
    if (filteredMultiRecurringPayload?.length) {
      const dateOnDayInput =
        _first(filteredMultiRecurringPayload)?.recurring?.recurring_type_selections?.month?.date_of_month;
      serviceSelectedData();
      setOnDayInput(dateOnDayInput);
    } else {
      setDaysCheckBoxesData([...daysCheckBoxesData]);
    }
  }, [filteredMultiRecurringPayload]);
  const serviceSelectedData = () => {
    const recurringData = _first(filteredMultiRecurringPayload)?.recurring;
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
    setRepeatInterval(recurringData?.recurring_type.length ? recurringData?.recurring_type : constants.WEEK);
    setStartDate(new Date(momentStart));
    setEndDate(new Date(momentEnd));
    setCustomInterval(recurringData?.recurring_frequency?.length ? recurringData?.recurring_frequency : 1);
    setRadioValue(recurringSelections?.month?.day_of_month ? constants.ONTHE : constants.ONDAY);
    setDisableOnThe(!recurringSelections?.month?.day_of_month);
    setDisableOnDay(!recurringSelections?.month?.date_of_month);
    SetWeekChange(
      recurringSelections?.month?.day_of_month?.week.length
        ? recurringSelections?.month?.day_of_month?.week
        : weekChange
    );
    const filteredWeek = week
      .filter((item) => item.value === recurringSelections?.month?.day_of_month?.week)
      ?.map((item) => item.label)
      .join(", ");
    SetselectedWeekChange(!filteredWeek ? "First" : filteredWeek);
    SetDayChange(
      recurringSelections?.month?.day_of_month?.day.length ? recurringSelections?.month?.day_of_month?.day : dayChange
    );
    const filteredday = days
      ?.filter((item) => item.value === recurringSelections?.month?.day_of_month?.day)
      ?.map((item) => item.label)
      .join(", ");
    SetselectedDayChange(!filteredday ? "Monday" : filteredday);
    setOnDayInput(
      recurringSelections?.month?.date_of_month?.length
        ? recurringSelections?.month?.date_of_month
        : selectedSlotDate?.date
    );

    if (filteredMultiRecurringPayload?.length) {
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
  };
  const handel_Rcurring_type_selections=(typeSelection)=>{
    let newStartDate = {
      start:  moment(startDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
      end:  moment(endDate).format(`${DATE_CONFIG.YEAR_FORMAT}`),
      recurring_frequency: customInterval,
      recurring_type: repeatInterval,
      recurring_type_name:RECURRING_TYPES_V2.DATE_OF_MONTH,
      recurring_type_selections:typeSelection
    }
   console.log('newStartDate',newStartDate);
    const newDStart=convertDateToUTC(getRecurringTypeData(newStartDate).startDate,true);
    setStartDate(new Date(newDStart));
    handleStartDateChange(new Date (newDStart))
    console.log('newDStart',newDStart);
  }

  const handleRepeatIntervalChange = (event) => {
    if (event.target.value === constants.MONTH) {
      setCustomInterval(1);

      selectRecurringCriteriaByStartDate(startDate, radioValue);
      if (radioValue === constants.ONDAY) {
        setDisableOnDay(false);
        setDisableOnThe(true);
      } else if (radioValue === constants.ONTHE) {
        setDisableOnThe(false);
        setDisableOnDay(true);
      }
    } else {
      if (event.target.value === constants.WEEK) {
        selectRecurringCriteriaByStartDate(startDate, constants.WEEK);
      } else {
        setDaysCheckBoxesData([...daysCheked]);
      }
    }
    setRepeatInterval(event.target.value);
  };

  const handelMonthChange = (event) => {
    SetMonthChange(event.target.value);
  };

  const handelOnDayInputChange = (event) => {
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
    }
    const typeSelection =  { month:{
      date_of_month: value
    }}
    handel_Rcurring_type_selections(typeSelection)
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
      if (date >= nextDate) {
        setEndDateError(false);
        setIsAvailablity(false);
      } else {
        setEndDateError(true);
        setIsAvailablity(true);
        setEndValidError(true);
      }
    }
    setEndDate(date);
  };
  const checkAvailabilityCall = (payload) => {
    let newValue = [];
    if (payload?.recurring?.recurring_type_name === RECURRING_TYPES_V2.WEEKLY) {
      newValue = payload?.recurring?.recurring_type_selections?.week;
    }
    if (payload?.recurring?.recurring_type_name === RECURRING_TYPES_V2.DATE_OF_MONTH) {
      newValue = [payload?.recurring?.recurring_type_selections?.month?.date_of_month];
    }
    if (payload?.recurring?.recurring_type_name === RECURRING_TYPES_V2.DAY_OF_MONTH) {
      newValue = [payload?.recurring?.recurring_type_selections?.month?.day_of_month.day];
    }
    const newSubmitPayload = {
      validationOnly: true,
      locationId: payload?.locationId,
      appointmentNotes: "",
      createdBy,
      events: [
        {
          eventTypeId: selecteSerId,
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
      newSubmitPayload.events[0].recurrenceType.weekIndex = [
        payload?.recurring?.recurring_type_selections?.month?.day_of_month?.week
      ];
    }

    setIsLoading(true);
    setDaysCheckBoxesData([...daysCheckBoxesData]);
    dispatch(fetcCheckAvailiblityServices(newSubmitPayload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (resp) {
          setCheckString(locales[language].SLOTS);
          setIsLoading(false);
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
          setIsLoading(false);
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
    dispatch(popMultiRecurringPayload(selecteSerId));
    dispatch(popMultiRecurringStatusPayload(selecteSerId));
    const checkedDays = daysCheckBoxesData.filter((checkbox) => checkbox.isChecked).map((checkbox) => checkbox.id);
    const payload = {
      serviceId: timesSlot?.serviceId?.length ? timesSlot?.serviceId : selecteSerId,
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
      checkAvailabilityCall(payload);
    } else if (repeatInterval === constants.WEEK) {
      payload.recurring.recurring_type_selections.week = selectedWeekDays || checkedDays;
      payload.recurring.recurring_type_name = RECURRING_TYPES_V2.WEEKLY;
      checkAvailabilityCall(payload);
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
      checkAvailabilityCall(payload);
    }
  };
  const handelDayChange = (event) => {
    SetDayChange(event.target.value);
    const filteredday = days
      .filter((item) => item.value === event.target.value)
      ?.map((item) => item.label)
      .join(", ");
    SetselectedDayChange(filteredday);
    const typeSelection =  {
      month :{
        day_of_month: {
          week: weekChange,
          day: event.target.value
        }
      }
    }
    handel_Rcurring_type_selections(typeSelection)
  };
  const handelWeekChange = (event) => {
    SetWeekChange(event.target.value);
    const filteredWeek = week
      .filter((item) => item.value === event.target.value)
      ?.map((item) => item.label)
      .join(", ");
    SetselectedWeekChange(filteredWeek);
    const typeSelection =  {
      month :{
        day_of_month: {
          week: event.target.value,
          day: dayChange
        }
      }
    }
    handel_Rcurring_type_selections(typeSelection)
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
      const filtereId = updatedData.filter((item) => item.isChecked === true)?.map((item) => item.id);
      setSelectedWeekDays(filtereId);
      const typeSelection =  {week :filtereId}
      if(filtereId&&isAtLeastOneChecked){
        handel_Rcurring_type_selections(typeSelection)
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

  const selectRecurringCriteriaByStartDate = (startDate, recurringType) => {
    const newDaysCheckBoxes = daysCheckBoxes.map((item) => {
      return {
        ...item,
        isChecked: false
      };
    });
    if (recurringType === constants.WEEK) {
      const selectedDay = getDayNameFromDate(startDate);
      const selectedDayIndex = newDaysCheckBoxes.findIndex((e) => e.name.toLowerCase() === selectedDay.toLowerCase());
      newDaysCheckBoxes[selectedDayIndex]["isChecked"] = true;
      setDaysCheckBoxesData([...newDaysCheckBoxes]);
    } else if (recurringType === constants.ONDAY) {
      const date = new Date(startDate);
      const day = date.getDate();
      setOnDayInput(day);
    } else if (recurringType === constants.ONTHE) {
      const dateName = getDayNameFromDate(startDate);
      const index = daysCheckBoxes.findIndex((e) => e.name.toLowerCase() === dateName.toLowerCase());
      SetDayChange(daysCheckBoxes[index]?.id);

      SetWeekChange(getWeekdayOrderInMonth(startDate, index));
    }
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
            {daysCheckBoxesData?.map((dayCheckBox, idx) => {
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
                onChange={handelOnDayInputChange}
                placeholder={constants.DAY}
                disabled={disableOnDay}
                sx={{ marginRight: "8px", width: "30px", paddingLeft: "10px" }}
              />
            </Box>
            <Box sx={{ color: (theme) => theme.palette.error.main }}>
              {dayInputError ? locales[language].REQUIRED : ""}
            </Box>
            <Box sx={{ display: "flex", gap: "30px" }}>
              <FormControlLabel
                disabled={ontheDisabled}
                value={constants.ONTHE}
                control={<Radio disableRipple disableElevation />}
                label={locales[language].ONTHE}
              />
              <FormControl variant="standard">
                <Select value={weekChange} onChange={handelWeekChange} disabled={disableOnThe}>
                  {week &&
                    week?.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl variant="standard">
                <Select value={dayChange} onChange={handelDayChange} disabled={disableOnThe}>
                  {days &&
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
                  {months &&
                    months?.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <Input type="tel" value={onDayInput} onChange={handelOnDayInputChange} placeholder={constants.DAY} />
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
                <Select value={weekChange} onChange={handelWeekChange} disabled={disableOnThe}>
                  {week &&
                    week?.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl>
                <Select value={dayChange} onChange={handelDayChange} disabled={disableOnThe}>
                  {days &&
                    days?.map((option) => (
                      <MenuItem key={option.label} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>

              <FormControl>
                <Select value={monthChange} onChange={handelMonthChange} disabled={disableOnThe}>
                  {months &&
                    months?.map((option) => (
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
  const renderselectedLine = () => {
    const checkDetails = daysCheckBoxesData.filter((dayCheckBox) => dayCheckBox.isChecked);

    let dayString = "";
    if (checkDetails.length === 7) {
      dayString = locales[language].EVERYDAY;
    } else {
      dayString = checkDetails?.map((dayCheckBox, idx) => (idx > 0 ? ", " : "") + dayCheckBox.name).join("");
    }
    if (repeatInterval === constants.WEEK) {
      return (
        <Typography>
          {locales[language].OCCURS} {dayString === locales[language].EVERYDAY ? "" : locales[language].EVERY}{" "}
          {customInterval == "1" ? "" : `${customInterval}  ${locales[language].WEEKSON}`} {dayString}{" "}
          {locales[language].STARTING} {formattedStartDate}{" "}
          {formattedEndDate && ` ${locales[language].UNTIL}  ${formattedEndDate}`}
        </Typography>
      );
    } else if (repeatInterval === constants.MONTH) {
      return (
        <Typography>
          {locales[language].OCCURS} {locales[language].EVERY}{" "}
          {customInterval == "1" ? locales[language].MONTH : `${customInterval} ${locales[language].MONTHS}`}{" "}
          {radioValue === constants.ONTHE
            ? `${locales[language].ONTHE} ${selectedWeekChange} ${selectedDayChange}`
            : `${locales[language].ONDAY} ${onDayInput}`}{" "}
          {locales[language].STARTING} {formattedStartDate}{" "}
          {formattedEndDate && `${locales[language].UNTIL}  ${formattedEndDate}`}
        </Typography>
      );
    } else if (repeatInterval === constants.YEAR) {
      const monthName = moment(parseInt(monthChange), "M").format(DATE_CONFIG.DATE_MONTH_FORMAT);
      return (
        <Typography>
          {locales[language].OCCURS} {locales[language].EVERY} {locales[language].YEAR}{" "}
          {radioValue === constants.ONTHE
            ? `${locales[language].ONTHE} ${selectedWeekChange} ${selectedDayChange} of ${monthName}`
            : `${locales[language].ONDAY} ${onDayInput} ${locales[language].OF}
                ${monthName}`}{" "}
          {formattedEndDate && `${locales[language].UNTIL}  ${formattedEndDate}`}
        </Typography>
      );
    }
    return (
      <Typography>
        {locales[language].OCCURS} {locales[language].EVERY}{" "}
        {customInterval === 1 ? locales[language].DAY : `${customInterval} ${locales[language].DAYS}`}{" "}
        {locales[language].STARTING} {formattedStartDate}{" "}
        {formattedEndDate && `${locales[language].UNTIL} ${formattedEndDate}`}
      </Typography>
    );
  };

  const handleStartDateChange = (date) => {
    const handelNextDate = new Date(date);
    handelNextDate?.setDate(date?.getDate() + 1);
    if (!date) {
      setDatePickerError(true);
      setIsAvailablity(true);
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date >= today) {
        setDatePickerError(false);
        setIsAvailablity(false);
        setStartValidError(false);
      } else {
        setDatePickerError(true);
        setIsAvailablity(true);
        setStartValidError(true);
      }
    }
    setStartDate(date);
    if (repeatInterval === constants.MONTH) {
      selectRecurringCriteriaByStartDate(date, radioValue);
    } else {
      selectRecurringCriteriaByStartDate(date, repeatInterval);
    }
    setEndDate(handelNextDate);
  };

  return (
    <Paper variant="outlined" sx={{ backgroundColor: "#fff", borderRadius: "10px", padding: "16px", marginTop: "6px" }}>
      <Typography sx={AppointmentStyles().repeatTypography}>{locales[language].REPEAT}</Typography>
      <Grid container spacing={1}>
        <Grid item lg={3} md={3}>
          <Typography sx={AppointmentStyles().recurringTimeText}>Start</Typography>
        </Grid>
        <Grid item lg={9} md={9}>
          <Box sx={{ paddingLeft: "20px", marginTop: "15px" }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={locales[language].START_DATE}
                value={startDate}
                onChange={handleStartDateChange}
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
              disabled={repeatInterval === constants.YEAR}
              error={customIntervalError}
            />
            <FormControl variant="standard">
              <Select disabled={customIntervalError} value={repeatInterval} onChange={handleRepeatIntervalChange}>
                {calenderInverval &&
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
          <Typography sx={AppointmentStyles().recurringTimeText}>End</Typography>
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
          <Box sx={AppointmentStyles().recurringSelectLine}>{renderselectedLine()}</Box>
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
