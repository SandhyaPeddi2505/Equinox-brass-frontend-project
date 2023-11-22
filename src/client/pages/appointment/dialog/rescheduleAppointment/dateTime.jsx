import React from "react";
import { Controller } from "react-hook-form";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import RescheduleStyles from "./RescheduleStyles";
import { Grid, TextField, Autocomplete } from "@mui/material";
import moment from "moment";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { errorMessage } from "@config/app-config";
import { rescheduleTimeSlots } from "@utils/countDownTimer";
import { getYearMonthDateFormat, getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";

const SelectDateTime = ({ control, appointmentDate }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const sixMonthsDates = (date) => moment(date).add(6, "months").toDate();
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).mui_format1;
  return (
    <>
      <Grid item md={6}>
        <Controller
          name={"appointmentDate"}
          control={control}
          rules={{ required: errorMessage.required }}
          defaultValue={getYearMonthDateFormat(appointmentDate)}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                value={value}
                label={locales[language].SELECT_DATE}
                sx={RescheduleStyles().datepickerStyle}
                pr={2}
                onChange={(event) => {
                  onChange(event);
                }}
                minDate={new Date()}
                maxDate={sixMonthsDates(new Date())}
                renderInput={(params) => <TextField {...params} />}
                format={dateFormat}
              />
            </LocalizationProvider>
          )}
        />
      </Grid>
      <Grid item md={6}>
        <Controller
          control={control}
          name={"appointmentSlot"}
          render={({ field: { onChange, value } }) => (
            <Autocomplete
              freeSolo
              sx={{ paddingLeft: "10px" }}
              options={rescheduleTimeSlots}
              onChange={(event, values) => {
                onChange(values);
              }}
              value={value}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Time"
                  variant="outlined"
                  onChange={onChange}
                  sx={RescheduleStyles.startTime}
                  inputProps={{
                    ...params.inputProps,
                    readOnly: true,
                    tabIndex: -1
                  }}
                />
              )}
            />
          )}
        />
      </Grid>
    </>
  );
};

export default SelectDateTime;
