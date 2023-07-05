import React, { useEffect, useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import moment from "moment";

import {
    Box,
    Checkbox,
    FormControl,
    FormControlLabel,
    FormLabel,
    Tab,
    Tabs,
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

    const formattedStartDate = moment(startDate).format("MM/DD/YYYY");
    const formattedEndDate = endDate ? moment(endDate).format("MM/DD/YYYY") : "";

    const handleRepeatIntervalChange = (event) => {
        setRepeatInterval(event.target.value);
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
        console.log('handelDayChange', event);
        SetDayChange(event.target.value)
    };
    const handelWeekChange = (event) => {
        console.log('handelWeekChange', event);
        SetWeekChange(event.target.value)
    };

    const handleRadioChange = (event) => {
        const selectedValue = event.target.value;

        if (selectedValue === "OnDay") {
            setRadioValue(selectedValue);
            setDisableOnThe(true);
            setDisableOnDay(false);
            SetDayChange("Saturady");
            SetWeekChange("First")
        } else if (selectedValue === "OnThe") {
            setRadioValue(selectedValue);
            setDisableOnDay(true);
            setDisableOnThe(false);
            setOnDayInput('')
        }
    };

    const renderRadioButtons = () => {
        if (repeatInterval === "month") {
            return (
                <Grid item xs={12}>
                    <FormControl component="fieldset">
                        <FormLabel component="legend">Choose an option:</FormLabel>
                        <RadioGroup value={radioValue} onChange={handleRadioChange}>
                            <Grid container alignItems="center">
                                <Grid item>
                                    <FormControlLabel
                                        value="OnDay"
                                        control={<Radio />}
                                        label="On Day"
                                    />
                                </Grid>
                                <Grid item>
                                    <Input
                                        type="number"
                                        value={onDayInput}
                                        onChange={handelOnDayInputChange}
                                        placeholder="Day"
                                        disabled={disableOnDay}
                                    />
                                </Grid>
                                <Grid item>
                                    <FormControlLabel
                                        value="OnThe"
                                        control={<Radio />}
                                        label="On The"
                                    />
                                    <Grid item>
                                        <FormControl fullWidth>
                                            <Select
                                                value={weekChange}
                                                onChange={handelWeekChange}
                                                disabled={disableOnThe}
                                            >
                                                <MenuItem value="First">First</MenuItem>
                                                <MenuItem value="Second">Second</MenuItem>
                                                <MenuItem value="Third">Third</MenuItem>
                                                <MenuItem value="Fourth">Fourth</MenuItem>
                                                <MenuItem value="Last">Last</MenuItem>

                                            </Select>
                                        </FormControl>

                                    </Grid>
                                    <Grid item>
                                        <FormControl fullWidth>
                                            <Select
                                                value={dayChange}
                                                onChange={handelDayChange}
                                                disabled={disableOnThe}
                                            >
                                                <MenuItem value="Saturady">Saturady</MenuItem>
                                                <MenuItem value="Sunday">Sunday</MenuItem>
                                                <MenuItem value="Monday">Monday</MenuItem>
                                                <MenuItem value="Tuesday">Tuesday</MenuItem>
                                                <MenuItem value="Wednesday">Wednesday</MenuItem>
                                                <MenuItem value="Thursday">Thursday</MenuItem>
                                                <MenuItem value="Friday">Friday</MenuItem>
                                            </Select>
                                        </FormControl>

                                    </Grid>
                                </Grid>
                            </Grid>

                        </RadioGroup>
                    </FormControl>
                </Grid>
            );
        }
        return null;
    };

    const handleStartDateChange = (date) => {
        setStartDate(date);
    };
    return (<>
        
                <Typography variant="h5">Repeat</Typography>
            
                <Typography>Start:</Typography>
         
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                        label={locales[language].START_DATE}
                        value={startDate}
                        onChange={handleStartDateChange}
                        renderInput={(params) => <TextField {...params} />}
                    />
                </LocalizationProvider>
            
                <Typography>Repeat Every:</Typography>
          
                <Input
                    type="number"
                    value={customInterval}
                    onChange={handleCustomIntervalChange}
                    fullWidth
                    placeholder="Custom Interval"
                />
            
                <FormControl fullWidth>
                    <Select
                        value={repeatInterval}
                        onChange={handleRepeatIntervalChange}
                    >
                        <MenuItem value="day">Day</MenuItem>
                        <MenuItem value="week">Week</MenuItem>
                        <MenuItem value="month">Month</MenuItem>
                        <MenuItem value="year">Year</MenuItem>
                    </Select>
                </FormControl>
                {renderRadioButtons()}
           
          
                <Typography>End:</Typography>
           
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                        label={locales[language].END_DATE}
                        value={endDate}
                        onChange={handleEndDateChange}
                        renderInput={(params) => <TextField {...params} />}
                    />
                </LocalizationProvider>
            
            <Typography>Occurs every month on the first Saturday starting {formattedStartDate} {formattedEndDate && `until ${formattedEndDate}`}  </Typography>
          
                <Button variant="contained" onClick={handleCheckAvailability}>Check Availability</Button></>
        
    );
};

export default RecurringAppointment;
