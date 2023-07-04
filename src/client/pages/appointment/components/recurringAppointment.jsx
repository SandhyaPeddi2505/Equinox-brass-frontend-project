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
    const [endDate, setEndDate] = useState(null);
    const [startDate, setStartDate] = useState(new Date());

    const formattedStartDate = moment(startDate).format("MM/DD/YYYY");
    const formattedEndDate = endDate ? moment(endDate).format("MM/DD/YYYY") : "";

    const handleRepeatIntervalChange = (event) => {
        setRepeatInterval(event.target.value);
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

    const handleStartDateChange = (date) => {
        setStartDate(date);
    };
        return (
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Typography variant="h5">Repeat</Typography>
                </Grid>
                <Grid item xs={6}>
                    <Typography>Start:</Typography>
                </Grid>
                <Grid item xs={6}>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                            label={locales[language].START_DATE}
                            value={startDate}
                            onChange={handleStartDateChange}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
                </Grid>
                <Grid item xs={12}>
                    <Typography>Repeat Every:</Typography>
                </Grid>
            
                <Grid item xs={6}>
                    <Input
                        type="number"
                        value={customInterval}
                        onChange={handleCustomIntervalChange}
                        fullWidth
                        placeholder="Custom Interval"
                    />
                </Grid>
                <Grid item xs={6}>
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
                </Grid>
                <Grid item xs={6}>
                    <Typography>End:</Typography>
                </Grid>
                <Grid item xs={6}>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                            label={locales[language].END_DATE}
                            value={endDate}
                            onChange={handleEndDateChange}
                            renderInput={(params) => <TextField {...params} />}
                        />
                    </LocalizationProvider>
                </Grid>
                <Typography>Occurs every month on the first Saturday starting {formattedStartDate} until {formattedEndDate}  </Typography>
                <Grid item xs={12}>
                    <Button variant="contained" onClick={handleCheckAvailability}>Check Availability</Button>
                </Grid>
            </Grid>
        );
};

export default RecurringAppointment;
