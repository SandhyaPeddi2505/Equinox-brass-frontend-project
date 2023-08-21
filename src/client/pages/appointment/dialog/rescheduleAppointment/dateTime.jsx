import React from "react";
import { Controller } from "react-hook-form";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import RescheduleStyles from "./RescheduleStyles";
import { Grid, TextField, Autocomplete } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { errorMessage } from "@config/app-config";
import { timeSlots } from "@utils/countDownTimer";
import { getYearMonthDateFormat } from "@utils/date";

const SelectDateTime = ({ control, appointmentDate, setTime }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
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
                renderInput={(params) => <TextField {...params} />}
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
              options={timeSlots}
              onChange={(event, values) => {
                onChange(values);
                values ? setTime(values) : setTime("");
              }}
              value={value}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Time"
                  variant="outlined"
                  onChange={onChange}
                  sx={RescheduleStyles.startTime}
                  // error={!!errors.appointmentSlot}
                  // helperText={errors.appointmentSlot ? errors.appointmentSlot.message : null}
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
