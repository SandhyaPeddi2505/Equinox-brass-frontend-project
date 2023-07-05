import React, { useEffect, useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import moment from "moment";
import { recursiveOptions, dayOfWeek, successMessage, DATE_CONFIG } from "@config/app-config";

import sicon from "@assets/images/svg/sicon.svg";
import micon from "@assets/images/svg/micon.svg";
import wicon from "@assets/images/svg/wicon.svg";
import ticon from "@assets/images/svg/ticon.svg";
import ficon from "@assets/images/svg/ficon.svg";
import siconselected from "@assets/images/svg/siconselected.svg";
import miconselected from "@assets/images/svg/miconselected.svg";
import wiconselected from "@assets/images/svg/wiconselected.svg";
import ticonselected from "@assets/images/svg/ticonselected.svg";
import ficonselected from "@assets/images/svg/ficonselected.svg";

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
    InputLabel
} from "@mui/material";

const RecurringAppointment = () => {
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
    const [repeatInterval, setRepeatInterval] = useState("week");
    const [customInterval, setCustomInterval] = useState("");
    const [onDayInput, setOnDayInput] = useState("");
    const [endDate, setEndDate] = useState(null);
    const [startDate, setStartDate] = useState(new Date());
    const [radioValue, setRadioValue] = useState("OnDay");
    const [dayChange, SetDayChange] = useState("Saturady");
    const [weekChange, SetWeekChange] = useState("First");
    const [disableOnDay, setDisableOnDay] = useState(false);
    const [disableOnThe, setDisableOnThe] = useState(true);
    const [monthChange, SetMonthChange] = useState("1");
    const formattedStartDate = moment(startDate).format("MM/DD/YYYY");
    const formattedEndDate = endDate ? moment(endDate).format("MM/DD/YYYY") : "";

    const daysCheckBoxes = [
        {
            name: dayOfWeek.SUNDAY,
            icon: sicon,
            iconChecked: siconselected,
            readOnly: false,
            isChecked: false,
            date: "05-07-2023"
        },
        {
            name: dayOfWeek.MONDAY,
            icon: micon,
            iconChecked: miconselected,
            readOnly: false,
            isChecked: true,
            date: "05-08-2023"
        },
        {
            name: dayOfWeek.TUESDAY,
            icon: ticon,
            iconChecked: ticonselected,
            readOnly: false,
            isChecked: false,
            date: "05-09-2023"
        },
        {
            name: dayOfWeek.WEDNESDAY,
            icon: wicon,
            iconChecked: wiconselected,
            readOnly: false,
            isChecked: false,
            date: "05-10-2023"
        },
        {
            name: dayOfWeek.THRUSDAY,
            icon: ticon,
            iconChecked: ticonselected,
            readOnly: false,
            isChecked: false,
            date: "05-11-2023"
        },
        {
            name: dayOfWeek.FRIDAY,
            icon: ficon,
            iconChecked: ficonselected,
            readOnly: false,
            isChecked: false,
            date: "05-12-2023"
        },
        {
            name: dayOfWeek.SATURDAY,
            icon: sicon,
            iconChecked: siconselected,
            readOnly: false,
            isChecked: false,
            date: "05-13-2023"
        }
    ];
    const [daysCheckBoxesData, setDaysCheckBoxesData] = useState(daysCheckBoxes);

    console.log('daysCheckBoxesData', daysCheckBoxesData);
    const handleRepeatIntervalChange = (event) => {
        setRepeatInterval(event.target.value);
        setDaysCheckBoxesData(daysCheckBoxes);
    };

    const handelMonthChange = (event) => {
        SetMonthChange(event.target.value);
    };

    const handelOnDayInputChange = (event) => {
        const value = event.target.value;
        const regex = /^(?:[1-9]|1\d|2[0-9]|3[0-1])$/; // Regex pattern to match values between 1 and 31

        if (value === "" || regex.test(value)) {
            setOnDayInput(value);
        }
    };

    const handleCustomIntervalChange = (event) => {
        setCustomInterval(event.target.value);
    };

    const handleEndDateChange = (date) => {
        setEndDate(date);
    };

    const handleCheckAvailability = () => {
        // Perform availability check logic here
    };
    const handelDayChange = (event) => {
        console.log("handelDayChange", event);
        SetDayChange(event.target.value);
    };
    const handelWeekChange = (event) => {
        console.log("handelWeekChange", event);
        SetWeekChange(event.target.value);
    };

    const handleDayCheck = (checkboxName) => {
        setDaysCheckBoxesData(
            daysCheckBoxesData.map((checkboxData) => {
                if (checkboxName === checkboxData.name) {
                    checkboxData.isChecked = !checkboxData.isChecked;
                }
                return checkboxData;
            })
        );
    };

    const handleRadioChange = (event) => {
        const selectedValue = event.target.value;

        if (selectedValue === "OnDay") {
            setRadioValue(selectedValue);
            setDisableOnThe(true);
            setDisableOnDay(false);
            SetDayChange("Saturady");
            SetWeekChange("First");
            SetMonthChange("1");
        } else if (selectedValue === "OnThe") {
            setRadioValue(selectedValue);
            setDisableOnDay(true);
            setDisableOnThe(false);
            setOnDayInput("");
        }
    };

    const renderRadioButtons = () => {

        if (repeatInterval === "week") {
            return (
                <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
                    {daysCheckBoxesData.map((dayCheckBox, idx) => {
                        return (
                            <>
                                <Checkbox
                                    icon={<img src={dayCheckBox.icon} />}
                                    checkedIcon={<img src={dayCheckBox.iconChecked} />}
                                    checked={dayCheckBox.isChecked}
                                    onChange={() => handleDayCheck(dayCheckBox.name)}
                                    disabled={dayCheckBox.readOnly}
                                />
                            </>
                        );
                    })}
                </Grid>
            );
        }
        else if (repeatInterval === "month") {

            return (
                <FormControl sx={{ "&.MuiFormControl-root ": { width: "100%" } }}>
                    <FormLabel component="legend"></FormLabel>
                    <RadioGroup value={radioValue} onChange={handleRadioChange}>
                        <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                            <FormControlLabel value="OnDay" control={<Radio />} label="On" />

                            <Input
                                type="number"
                                value={onDayInput}
                                onChange={handelOnDayInputChange}
                                placeholder="Day"
                                disabled={disableOnDay}
                            />
                        </Box>
                        <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                            <FormControlLabel value="OnThe" control={<Radio />} label="On The" />

                            <FormControl>
                                <Select value={weekChange} onChange={handelWeekChange} disabled={disableOnThe}>
                                    <MenuItem value="First">First</MenuItem>
                                    <MenuItem value="Second">Second</MenuItem>
                                    <MenuItem value="Third">Third</MenuItem>
                                    <MenuItem value="Fourth">Fourth</MenuItem>
                                    <MenuItem value="Last">Last</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl>
                                <Select value={dayChange} onChange={handelDayChange} disabled={disableOnThe}>
                                    <MenuItem value="Saturady">Saturady</MenuItem>
                                    <MenuItem value="Sunday">Sunday</MenuItem>
                                    <MenuItem value="Monday">Monday</MenuItem>
                                    <MenuItem value="Tuesday">Tuesday</MenuItem>
                                    <MenuItem value="Wednesday">Wednesday</MenuItem>
                                    <MenuItem value="Thursday">Thursday</MenuItem>
                                    <MenuItem value="Friday">Friday</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </RadioGroup>
                </FormControl>
            );
        } else if (repeatInterval === "year") {

            return (
                <FormControl sx={{ "&.MuiFormControl-root ": { width: "100%" } }}>
                    <FormLabel component="legend"></FormLabel>
                    <RadioGroup value={radioValue} onChange={handleRadioChange}>
                        <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                            <FormControlLabel value="OnDay" control={<Radio />} label="On" />
                            <FormControl>
                                <Select value={monthChange} onChange={handelMonthChange} disabled={disableOnDay}>
                                    <MenuItem value="1">January</MenuItem>
                                    <MenuItem value="2">February</MenuItem>
                                    <MenuItem value="3">March</MenuItem>
                                    <MenuItem value="4">April</MenuItem>
                                    <MenuItem value="5">May</MenuItem>
                                    <MenuItem value="6">June</MenuItem>
                                    <MenuItem value="7">July</MenuItem>
                                    <MenuItem value="8">August</MenuItem>
                                    <MenuItem value="9">September</MenuItem>
                                    <MenuItem value="10">October</MenuItem>
                                    <MenuItem value="11">November</MenuItem>
                                    <MenuItem value="12">December</MenuItem>
                                </Select>
                            </FormControl>

                            <Input
                                type="number"
                                value={onDayInput}
                                onChange={handelOnDayInputChange}
                                placeholder="Day"
                                disabled={disableOnDay}
                            />


                        </Box>
                        <br></br>
                        <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                            <FormControlLabel value="OnThe" control={<Radio />} label="On The" />

                            <FormControl>
                                <Select value={weekChange} onChange={handelWeekChange} disabled={disableOnThe}>
                                    <MenuItem value="First">First</MenuItem>
                                    <MenuItem value="Second">Second</MenuItem>
                                    <MenuItem value="Third">Third</MenuItem>
                                    <MenuItem value="Fourth">Fourth</MenuItem>
                                    <MenuItem value="Last">Last</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl>
                                <Select value={dayChange} onChange={handelDayChange} disabled={disableOnThe}>
                                    <MenuItem value="Saturady">Saturady</MenuItem>
                                    <MenuItem value="Sunday">Sunday</MenuItem>
                                    <MenuItem value="Monday">Monday</MenuItem>
                                    <MenuItem value="Tuesday">Tuesday</MenuItem>
                                    <MenuItem value="Wednesday">Wednesday</MenuItem>
                                    <MenuItem value="Thursday">Thursday</MenuItem>
                                    <MenuItem value="Friday">Friday</MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl>
                                <Select value={monthChange} onChange={handelMonthChange} disabled={disableOnThe}>
                                    <MenuItem value="1">January</MenuItem>
                                    <MenuItem value="2">February</MenuItem>
                                    <MenuItem value="3">March</MenuItem>
                                    <MenuItem value="4">April</MenuItem>
                                    <MenuItem value="5">May</MenuItem>
                                    <MenuItem value="6">June</MenuItem>
                                    <MenuItem value="7">July</MenuItem>
                                    <MenuItem value="8">August</MenuItem>
                                    <MenuItem value="9">September</MenuItem>
                                    <MenuItem value="10">October</MenuItem>
                                    <MenuItem value="11">November</MenuItem>
                                    <MenuItem value="12">December</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>
                    </RadioGroup>
                </FormControl>
            );
        }

        return null;
    };

    const handleStartDateChange = (date) => {
        setStartDate(date);
    };
    return (
        <Paper variant="outlined" sx={{ backgroundColor: "#fff", borderRadius: "10px", padding: "16px" }}>
            <Typography variant="h5">Repeat</Typography>
            <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                <Typography>Start:</Typography>

                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                        label={locales[language].START_DATE}
                        value={startDate}
                        onChange={handleStartDateChange}
                        renderInput={(params) => <TextField {...params} />}
                    />
                </LocalizationProvider>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                <Typography>Repeat Every:</Typography>
                <Box>
                    <Input
                        type="number"
                        value={customInterval}
                        onChange={handleCustomIntervalChange}
                        placeholder="Custom Interval"
                        sx={{ marginRight: "8px" }}
                    />

                    <FormControl>
                        <Select value={repeatInterval} onChange={handleRepeatIntervalChange}>
                            <MenuItem value="day">Day</MenuItem>
                            <MenuItem value="week">Week</MenuItem>
                            <MenuItem value="month">Month</MenuItem>
                            <MenuItem value="year">Year</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>

            {renderRadioButtons()}
            <Box sx={{ display: "flex", justifyContent: "space-evenly", margin: "8px 0" }}>
                <Typography>End:</Typography>
                <Box>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                            label={locales[language].END_DATE}
                            value={endDate}
                            onChange={handleEndDateChange}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
                </Box>
            </Box>
            <Box sx={{ textAlign: "end", margin: "8px 0" }}>
                <Typography>
                    Occurs every month on the first Saturday starting {formattedStartDate}{" "}
                    {formattedEndDate && `until ${formattedEndDate}`}{" "}
                </Typography>
            </Box>
            <Box sx={{ textAlign: "end", margin: "8px 0" }}>
                <Button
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
                >
                    Check Availability
                </Button>
            </Box>
        </Paper>
    );
};

export default RecurringAppointment;
