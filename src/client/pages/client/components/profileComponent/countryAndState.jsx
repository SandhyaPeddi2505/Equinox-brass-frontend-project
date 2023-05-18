import React, { useState } from "react";
import { Box, Button, Divider, Grid, IconButton, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { errorMessage } from "@config/app-config";
import MenuItem from "@mui/material/MenuItem";
import { locales } from "@translations";
import { useSelector } from "react-redux";
function countryAndState(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedCountry, setSelectedCountry] = useState({});
  const [selectedState, setSelectedState] = useState({});
  const { control, errors } = props;
  const data = JSON.parse(localStorage.getItem("app_meta"));
  const countries = data.countries;
  console.log(countries);

  const handleCountryChange = (event) => {
    const selectedCountryName = event?.target?.value;
    const countryData =
      countries &&
      Object.values(countries).filter((con) => {
        if (con.name.toLowerCase().equals(selectedCountry.toLowerCase)) {
          return con;
        }
      });
    console.log(countryData);
  };
  return (
    <>
      <Grid item lg={3}>
        <Controller
          name="country"
          control={control}
          rules={{
            required: errorMessage.Required
          }}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={locales[language].COUNTRY}
              variant="outlined"
              fullWidth
              margin="normal"
              error={!!errors.country}
              helperText={errors.country ? errors.country.message : null}
            />
          )}
        />
      </Grid>
      <Grid item lg={3}>
        <Controller
          name="state"
          control={control}
          rules={{
            required: errorMessage.Required
          }}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={locales[language].STATE}
              variant="outlined"
              fullWidth
              margin="normal"
              error={!!errors.state}
              helperText={errors.state ? errors.state.message : null}
            />
          )}
        />
      </Grid>
      <Grid item lg={3}>
        <Controller
          name="city"
          control={control}
          rules={{
            required: errorMessage.Required
          }}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={locales[language].CITY}
              variant="outlined"
              fullWidth
              margin="normal"
              error={!!errors.city}
              helperText={errors.city ? errors.city.message : null}
            />
          )}
        />
      </Grid>
      <Grid item lg={3}>
        <Controller
          name="country"
          control={control}
          rules={{
            required: errorMessage.Required
          }}
          render={({ field: { onChange, value } }) => (
            <TextField
              id="outlined-select-currency"
              sx={{ minWidth: "100%", mt: 2 }}
              select
              onChange={(value) => {
                onChange(value);
                handleCountryChange(value);
              }}
              value={value?.toLowerCase()}
              error={!!errors.country}
              label={locales[language].COUNTRY}
              helperText={errors.country ? errors.country.message : null}
            >
              {countries &&
                Object.values(countries).map((option) => {
                  console.log(option);
                  return (
                    <MenuItem key={option.countryId} value={option.name.toLowerCase()} sx={{ minWidth: "100%" }}>
                      {option.name}
                    </MenuItem>
                  );
                })}
            </TextField>
          )}
        />
      </Grid>
    </>
  );
}

export default countryAndState;
