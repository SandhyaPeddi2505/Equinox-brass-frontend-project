import React, { useEffect, useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import moment from "moment";
import { REGEX, dayOfWeek, constants, DATE_CONFIG, days, week, months, calenderInverval } from "@config/app-config";
import Caution from "@assets/images/svg/caution.svg";
import { fetcCheckAvailiblityServices, setEventRecurringState, settRecurringPayload, setMultiRecurringPayload, popMultiRecurringPayload } from "@redux/slices/appointmentSlice";
import { REDUX_KEYS } from "@config/app-config";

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
    FormGroup,
    Select,
    MenuItem,
    Input,
    Button,
    Grid,
    InputLabel,
    CircularProgress,
} from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import { daysCheckBoxes } from "@utils/recurringAppointment";

const RecurringAppointment = ({selectedSlots,selecteSerId, filteredMultiRecurringPayload, selectedSlotDate, timesSlot, selectedDate, selectedStates }) => {

    const dataDisplay= selectedSlots.filter((e) => e.serviceId === selecteSerId);
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
    const [repeatInterval, setRepeatInterval] = useState(constants.WEEK);
    const [customInterval, setCustomInterval] = useState(1);
    const [onDayInput, setOnDayInput] = useState(selectedSlotDate?.date);
    const [startDate, setStartDate] = useState(new Date(selectedDate));
    const [endDate, setEndDate] = useState(new Date(selectedDate));
    const [radioValue, setRadioValue] = useState(constants.ONDAY);
    const [dayChange, SetDayChange] = useState(1);
    const [weekChange, SetWeekChange] = useState(1);
    const [selectedWeekChange, SetselectedWeekChange] = useState("First");
    const [selectedDayChange, SetselectedDayChange] = useState("Sunday");
    const [disableOnDay, setDisableOnDay] = useState(false);
    const [disableOnThe, setDisableOnThe] = useState(true);
    const [monthChange, SetMonthChange] = useState(selectedSlotDate?.month);
    const formattedStartDate = moment(startDate).format(`${DATE_CONFIG.YEAR_FORMAT} `)
    const formattedEndDate = endDate ? moment(endDate).format(`${DATE_CONFIG.YEAR_FORMAT} `) : "";
    const [customIntervalError, setCustomIntervalError] = useState(false);
    const [dayInputError, setDayInputError] = useState(false);
    const [monthIntervalError, setMonthIntervalError] = useState(false);
    const [ontheDisabled, setOntheDisabled] = useState(false);
    const [datePickerError, setDatePickerError] = useState(false);
    const [endDateError, setEndDateError] = useState(false);
    const [checkboxError, setCheckboxError] = useState(false);
    const [isAvailablity, setIsAvailablity] = useState(true);
    const [selectedWeekDays, setSelectedWeekDays] = useState();
    const [errorString, setErrorString] = useState();
    const [loading, setIsLoading] = useState(false);
    const daysCheked =daysCheckBoxes;
    const dispatch = useDispatch();
    const [daysCheckBoxesData, setDaysCheckBoxesData] = useState(daysCheked);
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
    }, [startDate, repeatInterval, customInterval, radioValue, onDayInput, weekChange, dayChange, monthChange, endDate, customIntervalError, dayInputError, monthIntervalError, datePickerError, endDateError, checkboxError]);
    useEffect(() => {
        if (filteredMultiRecurringPayload?.length) {
            serviceSelectedData();
        }
    }, [filteredMultiRecurringPayload]);

    const serviceSelectedData = () => {
        setRepeatInterval(filteredMultiRecurringPayload[0]?.recurring?.recurring_type.length ? filteredMultiRecurringPayload[0]?.recurring?.recurring_type : constants.WEEK);
        setStartDate(new Date(filteredMultiRecurringPayload[0]?.recurring?.start));
        setEndDate(new Date(filteredMultiRecurringPayload[0]?.recurring?.end));
        setCustomInterval(filteredMultiRecurringPayload[0]?.recurring?.recurring_frequency?.length ? filteredMultiRecurringPayload[0]?.recurring?.recurring_frequency : 1);
        setRadioValue(filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month ? constants.ONTHE : constants.ONDAY)
        setDisableOnThe(filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month ? false : true);
        setDisableOnDay(filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.date_of_month ? false : true);
        SetWeekChange(filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month?.week.length ? filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month?.week : 1);
        const filteredWeek = week
            .filter(item => item.value === filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month?.week)
            ?.map(item => item.label)
            .join(', ');
        SetselectedWeekChange(!filteredWeek ? "First" : filteredWeek)
        SetDayChange(filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month?.day.length ? filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month?.day : 1);
        const filteredday = days?.filter(item => item.value === filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.day_of_month?.day)?.map(item => item.label).join(', ');
        SetselectedDayChange(!filteredday ? "Sunday" : filteredday)
        setOnDayInput(filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.date_of_month?.length ? filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.month?.date_of_month : selectedSlotDate?.date);

        if (filteredMultiRecurringPayload?.length) {
            let newWeeks = filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.week?.length ? filteredMultiRecurringPayload[0]?.recurring?.recurring_type_selections?.week : 1;
            newWeeks = Array.isArray(newWeeks) ? newWeeks : [];
            const updatedDaysCheckBoxesData = daysCheckBoxes?.map((day) => ({
                ...day,
                isChecked: newWeeks.includes(day.id),
            }));

            if (updatedDaysCheckBoxesData) {
                setDaysCheckBoxesData(updatedDaysCheckBoxesData)
            }
            else {
                setDaysCheckBoxesData(daysCheckBoxes)
            }
        }
        else {
            setDaysCheckBoxesData(daysCheckBoxes)
        }
    }

    const handleRepeatIntervalChange = (event) => {
        if (event.target.value === constants.MONTH) {
            setCustomInterval(1);
            if (radioValue === constants.ONDAY) {
                setDisableOnDay(false)
                setDisableOnThe(true)
            }
            else if (radioValue === constants.ONTHE) {
                setDisableOnThe(false)
                setDisableOnDay(true)
            }
        }
        setRepeatInterval(event.target.value);
        setDaysCheckBoxesData(daysCheckBoxes);
    };

    const handelMonthChange = (event) => {
        SetMonthChange(event.target.value);
    };

    const handelOnDayInputChange = (event) => {
        const value = event.target.value;
        const regex = REGEX.ONETOTHIRTYONE
        if (value === "" || value === null) {
            setDayInputError(true);
            setIsAvailablity(true)
            setOnDayInput(value);
            setOntheDisabled(true)
        }
        else if (regex.test(value)) {
            setOnDayInput(value);
            setDayInputError(false)
            setIsAvailablity(false)
            setOntheDisabled(false)
        }
    };
    const handleCustomIntervalChange = (event) => {
        const value = event.target.value;
        if (repeatInterval === constants.MONTH) {
            const regex = REGEX.ONETOSIX
            if (value === "" || value === null) {
                setCustomIntervalError(true);
                setCustomInterval(value);
                setMonthIntervalError(false)
                setIsAvailablity(true)
            }
            else if (value > 6) {
                setMonthIntervalError(true)
            }
            else if (regex.test(value)) {
                setCustomInterval(value);
                setCustomIntervalError(false);
                setMonthIntervalError(false);
                setIsAvailablity(false)
            }
        } else {
            const regex = REGEX.ONETONINTYNINE
            if (value === "" || value === null) {
                setCustomIntervalError(true);
                setCustomInterval(value);
                setIsAvailablity(true)
            } else if (regex.test(value)) {
                setCustomInterval(value);
                setCustomIntervalError(false);
                setIsAvailablity(false)
            }
        }

    };

    const handleEndDateChange = (date) => {
        if (!date) {
            setEndDateError(true);
            setIsAvailablity(true)
        } else {
            setEndDateError(false);
            setIsAvailablity(false)
        }
        setEndDate(date);
    };
    const checkAvailabilityCall = (payload) => {
        setIsLoading(true)
        dispatch(fetcCheckAvailiblityServices(payload))
            .unwrap()
            .then((resp) => {

                if (resp.availability) {
                    setIsLoading(false)
                    dispatch(settRecurringPayload({ state: 'Success', data: payload }));
                    dispatch(setMultiRecurringPayload({ state: 'Success', data: payload }));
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
                    dispatch(setEventRecurringState({ state: true, data: false }));
                    setErrorString(resp.messages[0].errorMessage);
                    setIsLoading(false)
                }

            })
            .catch((err) => {
                setIsLoading(false)
            });
    }

    const handleCheckAvailability = () => {
        dispatch(popMultiRecurringPayload(selecteSerId));
        const payload = {
            serviceId: timesSlot?.serviceId,
            employeeId: timesSlot?.employeeId,
            locationId: selectedStates.location.id,
            timeSlot: {
                start: timesSlot?.length? timesSlot?.startTime: dataDisplay[0]?.timeData.start,
                end:  timesSlot?.length? timesSlot?.endTime: dataDisplay[0]?.timeData.end,
            },
            recurring: {
                start: moment(startDate).format(DATE_CONFIG.YEAR_FORMAT),
                end: moment(endDate).format(DATE_CONFIG.YEAR_FORMAT),
                recurring_frequency: customInterval,
                recurring_type: repeatInterval,
                recurring_type_selections: {},
            }
        };
        if (repeatInterval === constants.DAY) {
            payload.recurring.recurring_type_selections.day = customInterval;
            checkAvailabilityCall(payload);
        } else if (repeatInterval === constants.WEEK) {
            payload.recurring.recurring_type_selections.week = selectedWeekDays ? selectedWeekDays : [1];
            checkAvailabilityCall(payload);
        } else if (repeatInterval === constants.MONTH) {
            if (radioValue === constants.ONDAY) {
                payload.recurring.recurring_type_selections.month = {
                    date_of_month: onDayInput,
                };
            } else if (radioValue === constants.ONTHE) {
                payload.recurring.recurring_type_selections.month = {
                    day_of_month: {
                        week: weekChange,
                        day: dayChange,
                    },
                };
            }
            checkAvailabilityCall(payload);
        }
    };
    const handelDayChange = (event) => {
        SetDayChange(event.target.value);
        const filteredday = days
            .filter(item => item.value === event.target.value)
            ?.map(item => item.label)
            .join(', ');
        SetselectedDayChange(filteredday)
    };
    const handelWeekChange = (event) => {
        SetWeekChange(event.target.value);
        const filteredWeek = week
            .filter(item => item.value === event.target.value)
            ?.map(item => item.label)
            .join(', ');
        SetselectedWeekChange(filteredWeek)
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
            const filtereId = updatedData.filter(item => item.isChecked === true)?.map(item => item.id);
            setSelectedWeekDays(filtereId);
            if (isAtLeastOneChecked) {
                setIsAvailablity(false)
            } else {
                setIsAvailablity(true)
            }
            setCheckboxError(!isAtLeastOneChecked);

            return updatedData;
        });
    };

    const handleRadioChange = (event) => {
        const selectedValue = event.target.value;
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
                                        icon={<img src={dayCheckBox.icon} />}
                                        checkedIcon={<img src={dayCheckBox.iconChecked} />}
                                        checked={dayCheckBox.isChecked}
                                        onChange={() => handleDayCheck(dayCheckBox.name)}
                                        disabled={dayCheckBox.readOnly}
                                        error={checkboxError}
                                    />
                                </>
                            );
                        })}
                    </Grid>
                    <Grid sx={{ textAlign: "center" }} >{checkboxError && <Box sx={{ color: "red" }}>{locales[language].DAY_REQUIRED}</Box>}</Grid>
                </>
            );
        }
        else if (repeatInterval === constants.MONTH) {
            return (
                <FormControl sx={{ "&.MuiFormControl-root ": { width: "100%" } }}>
                    <FormLabel component="legend"></FormLabel>
                    <RadioGroup value={radioValue} onChange={handleRadioChange} sx={{ paddingLeft: "130px" }}>
                        <Box sx={{ display: "flex", gap: "57px" }}>
                            <FormControlLabel value={constants.ONDAY} control={<Radio />} label={locales[language].ON} />
                            <Input
                                type="tel"
                                value={onDayInput}
                                onChange={handelOnDayInputChange}
                                placeholder={constants.DAY}
                                disabled={disableOnDay}
                                sx={{ marginRight: "8px", width: "50px", paddingLeft: "20px" }}
                            />
                        </Box>
                        <Box sx={{ color: "red" }}>{dayInputError ? locales[language].REQUIRED : ""}</Box>
                        <Box sx={{ display: "flex", gap: "30px" }}>
                            <FormControlLabel disabled={ontheDisabled} value={constants.ONTHE} control={<Radio />} label={locales[language].ONTHE} />
                            <FormControl variant="standard">
                                <Select value={weekChange} onChange={handelWeekChange} disabled={disableOnThe}>
                                    {week &&
                                        week?.map((option) => (
                                            <MenuItem key={option.label} value={option.value} >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                </Select>
                            </FormControl>
                            <FormControl variant="standard">
                                <Select value={dayChange} onChange={handelDayChange} disabled={disableOnThe}>
                                    {days &&
                                        days?.map((option) => (
                                            <MenuItem key={option.label} value={option.value} >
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
                                            <MenuItem key={option.label} value={option.value} >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                </Select>
                            </FormControl>
                            <Input
                                type="tel"
                                value={onDayInput}
                                onChange={handelOnDayInputChange}
                                placeholder={constants.DAY}
                            />
                        </Box>
                        <br></br>
                        <Box sx={{ display: "flex", justifyContent: "space-evenly", backgroundColor: "red" }}>
                            <FormControlLabel value={constants.ONTHE} control={<Radio />} label={locales[language].ONTHE} />

                            <FormControl>
                                <Select value={weekChange} onChange={handelWeekChange} disabled={disableOnThe}>
                                    {week &&
                                        week?.map((option) => (
                                            <MenuItem key={option.label} value={option.value} >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                </Select>
                            </FormControl>
                            <FormControl>
                                <Select value={dayChange} onChange={handelDayChange} disabled={disableOnThe}>
                                    {days &&
                                        days?.map((option) => (
                                            <MenuItem key={option.label} value={option.value} >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                </Select>
                            </FormControl>

                            <FormControl>
                                <Select value={monthChange} onChange={handelMonthChange} disabled={disableOnThe}>
                                    {months &&
                                        months?.map((option) => (
                                            <MenuItem key={option.label} value={option.value} >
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
        const checkDetails = daysCheckBoxesData
            .filter((dayCheckBox) => dayCheckBox.isChecked);

        var dayString = "";
        if (checkDetails.length === 7) {
            dayString = locales[language].EVERYDAY
        } else {
            dayString = checkDetails?.map((dayCheckBox, idx) => (
                (idx > 0 ? ", " : "") + dayCheckBox.name
            )).join('');
        }
        if (repeatInterval === constants.WEEK) {
            return (
                <Typography>
                    {locales[language].OCCURS} {dayString === locales[language].EVERYDAY ? '' : locales[language].EVERY} {customInterval == "1" ? '' : `${customInterval}  ${locales[language].WEEKSON}`}{" "}
                    {dayString}{" "}
                    {locales[language].STARTING} {formattedStartDate} {formattedEndDate && ` ${locales[language].UNTIL}  ${formattedEndDate}`}
                </Typography>
            );
        }
        else if (repeatInterval === constants.MONTH) {
            return (
                <Typography>
                    {locales[language].OCCURS} {locales[language].EVERY} {customInterval == "1" ? locales[language].MONTH : `${customInterval} ${locales[language].MONTHS}`} {radioValue === constants.ONTHE ? `${locales[language].ONTHE} ${selectedWeekChange} ${selectedDayChange}` : `${locales[language].ONDAY} ${onDayInput}`}  {locales[language].STARTING} {formattedStartDate} {formattedEndDate && `${locales[language].UNTIL}  ${formattedEndDate}`}
                </Typography>
            );
        } else if (repeatInterval === constants.YEAR) {
            const monthName = moment(parseInt(monthChange), 'M').format(DATE_CONFIG.DATE_MONTH_FORMAT)
            return (
                <Typography>
                    {locales[language].OCCURS} {locales[language].EVERY} {locales[language].YEAR} {radioValue === constants.ONTHE ? `${locales[language].ONTHE} ${selectedWeekChange} ${selectedDayChange} of ${monthName}` : `${locales[language].ONDAY} ${onDayInput} ${locales[language].OF} 
                ${monthName}`} {formattedEndDate && `${locales[language].UNTIL}  ${formattedEndDate}`}
                </Typography>
            );
        }
        return (
            <Typography>
                {locales[language].OCCURS} {locales[language].EVERY} {customInterval === 1 ? locales[language].DAY : `${customInterval} ${locales[language].DAYS}`}  {locales[language].STARTING} {formattedStartDate} {formattedEndDate && `${locales[language].UNTIL} ${formattedEndDate}`}
            </Typography>
        );
    };

    const handleStartDateChange = (date) => {
        if (!date) {
            setDatePickerError(true);
            setIsAvailablity(true)
        } else {
            setDatePickerError(false);
            setIsAvailablity(false)
        }
        setStartDate(date);
        setEndDate(date)
    };
    return (
            <Paper variant="outlined" sx={{ backgroundColor: "#fff", borderRadius: "10px", padding: "16px" }}>
                <Typography sx={AppointmentStyles().repeatTypography} >{locales[language].REPEAT}</Typography>
                <Grid container spacing={1}>
                    <Grid item lg={3}>
                        <Typography sx={AppointmentStyles().recurringTimeText}>Start</Typography>
                    </Grid>
                    <Grid item lg={9}>
                        <Box sx={{ paddingLeft: "20px", marginTop: "15px" }}>
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                <DatePicker
                                    label={locales[language].START_DATE}
                                    value={startDate}
                                    onChange={handleStartDateChange}
                                    renderInput={(params) => <TextField {...params} />}
                                    minDate={new Date()}
                                    error={datePickerError}
                                />
                            </LocalizationProvider>

                            {datePickerError && <Box sx={{ color: "red" }}>{locales[language].STARTREQUIRED}</Box>}
                        </Box>
                    </Grid>
                    <Grid item lg={3}>
                        <Typography sx={{
                            fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey, textAlign: "right", marginTop: "27px"
                        }}>{locales[language].REPEAT_EVERY}</Typography>
                    </Grid>
                    <Grid item lg={9}>
                        <Box sx={{ paddingLeft: "22px", marginTop: "15px" }}>
                            <Input
                                type="tel"
                                value={customInterval}
                                onChange={handleCustomIntervalChange}
                                placeholder="Custom Interval"
                                sx={{ marginRight: "8px", width: "50px", paddingLeft: "20px" }}
                                disabled={repeatInterval === constants.YEAR}
                                error={customIntervalError}
                            />
                            <FormControl variant="standard">
                                <Select disabled={customIntervalError} value={repeatInterval} onChange={handleRepeatIntervalChange}>
                                    {calenderInverval &&
                                        calenderInverval?.map((option) => (
                                            <MenuItem key={option.label} value={option.value} >
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                </Select>
                            </FormControl>
                            <Box sx={{ color: "red" }}>{customIntervalError ? locales[language].REQUIRED : ""}</Box>
                            <Box sx={{ color: "red" }}>{monthIntervalError ? locales[language].BETWEENONETOSIX : ""}</Box>
                        </Box>
                    </Grid>
                    <Grid item lg={12}>
                        {renderRadioButtons()}
                    </Grid>
                    <Grid item lg={3}>
                        <Typography sx={AppointmentStyles().recurringTimeText}>End</Typography>
                    </Grid>
                    <Grid item lg={9}>
                        <Box sx={{ paddingLeft: "20px", marginTop: "15px" }}>
                            <Box>
                                <LocalizationProvider dateAdapter={AdapterDateFns}>
                                    <DatePicker
                                        label={locales[language].END_DATE}
                                        value={endDate}
                                        onChange={handleEndDateChange}
                                        renderInput={(params) => <TextField {...params} />}
                                        minDate={startDate}
                                        error={endDateError}
                                    />
                                </LocalizationProvider>
                            </Box>
                            {endDateError && <Box sx={{ color: "red" }}>{locales[language].ENDREQUIRED}</Box>}
                        </Box>
                    </Grid>
                    <Grid item lg={3}></Grid>
                    <Grid item lg={9}>
                        <Box sx={AppointmentStyles().recurringSelectLine}>{renderselectedLine()}</Box>
                    </Grid>
                    {errorString &&
                        <Grid item lg={12}>
                            <Box sx={{ display: "flex", justifyContent: "start" }}>
                                <img
                                    style={{ marginRight: "8px", textAlign: "center", paddingTop: "12px" }}
                                    src={Caution}
                                />
                                <Box sx={AppointmentStyles().recurringSelectLine}>
                                    {errorString}
                                </Box>

                            </Box>

                        </Grid>
                    }

                </Grid>

                <Box sx={{ textAlign: "end", margin: "8px 0" }}>
                    {loading ? <Button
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
                        {locales[language].CHECK_AVAILABILITY}
                        {" "}
                        <CircularProgress sx={{ marginLeft: "10px" }} color="inherit" size={16} />
                    </Button> : <Button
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
                    </Button>}
                </Box>
            </Paper>
    );
};

export default RecurringAppointment;
