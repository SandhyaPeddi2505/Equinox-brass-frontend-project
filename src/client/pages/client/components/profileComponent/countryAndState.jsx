import React, { useState, useEffect } from "react";
import { Box, Button, Divider, Grid, IconButton, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { errorMessage } from "@config/app-config";
import MenuItem from "@mui/material/MenuItem";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { getSelectedCountry, getSelectedState } from "./utility";
function countryAndState(props) {
  const { personalDetails } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const { control, errors } = props;
  const localData = JSON.parse(localStorage.getItem("app_meta"));
  const countries = localData.countries;
  const getStateAndCities = () => {
    const data = {};
    const country = getSelectedCountry(localData.countries, personalDetails.country);
    const state = getSelectedState(country[0].states, personalDetails.state);
    data.country = country[0];
    data.state = state[0];
    return data;
  };

  const handleCountryChange = (event) => {
    const selectedCountryName = event?.target?.value;
    const countryData = getSelectedCountry(countries, selectedCountryName);
    setSelectedCountry(countryData[0]);
    setSelectedState({});
  };

  const handleStateChange = (event) => {
    const selectedStateName = event?.target?.value;
    let country;
    if (!selectedCountry) {
      country = Object.values(countries).filter((c) => {
        if (c.name.toLowerCase().includes(personalDetails?.country?.toLowerCase())) {
          return c;
        }
      });
    }
    const selCountry = selectedCountry || country[0];
    const stateData = getSelectedState(selCountry.states, selectedStateName);
    setSelectedState(stateData[0]);
  };
  const countryData = selectedCountry || getStateAndCities().country;
  const stateData = selectedState || getStateAndCities().state || {};
  return (
    <>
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
                Object.values(countries).map((option) => (
                  <MenuItem
                    key={option.countryId}
                    id={option.countryId}
                    value={option.name.toLowerCase()}
                    sx={{ minWidth: "100%" }}
                  >
                    {option.name}
                  </MenuItem>
                ))}
            </TextField>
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
          render={({ field: { onChange, value } }) => (
            <TextField
              id="outlined-select-currency"
              sx={{ minWidth: "100%", mt: 2 }}
              select
              onChange={(value) => {
                onChange(value);
                handleStateChange(value);
              }}
              value={value?.toLowerCase()}
              error={!!errors.state}
              label={locales[language].STATE}
              helperText={errors.state ? errors.state.message : null}
            >
              {countryData &&
                countryData?.states &&
                Object.values(countryData?.states).map((option) => (
                  <MenuItem key={option.stateId} value={option.name.toLowerCase()} sx={{ minWidth: "100%" }}>
                    {option.name}
                  </MenuItem>
                ))}
            </TextField>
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
          render={({ field: { onChange, value } }) => (
            <TextField
              id="outlined-select-currency"
              sx={{ minWidth: "100%", mt: 2 }}
              select
              onChange={(value) => {
                onChange(value);
              }}
              value={value?.toLowerCase()}
              error={!!errors.city}
              label={locales[language].CITY}
              helperText={errors.city ? errors.city.message : null}
            >
              {stateData &&
                stateData.cities &&
                Object.values(stateData.cities).map((option) => (
                  <MenuItem key={option.cityId} value={option.name.toLowerCase()} sx={{ minWidth: "100%" }}>
                    {option.name}
                  </MenuItem>
                ))}
            </TextField>
          )}
        />
      </Grid>
    </>
  );
}

export default countryAndState;
