import React, { useState } from "react";
import { Grid, TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import { errorMessage } from "@config/app-config";
import MenuItem from "@mui/material/MenuItem";
import { locales } from "@translations";
import { useSelector } from "react-redux";
function countryAndState(props) {
  const { personalDetails } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const { control, errors } = props;
  const localData = JSON.parse(localStorage.getItem("app_meta"));
  const countries = localData?.countries;
  const getStateAndCities = () => {
    const data = {};
    const country =
      countries &&
      Object.values(countries).filter((c) => {
        if (c.id === personalDetails.countryId) {
          return c;
        }
      });
    const state =
      country.length > 0 &&
      Object.values(country[0].states).filter((c) => {
        if (c.id === personalDetails.stateId) {
          return c;
        }
      });
    data.country = country[0];
    data.state = state[0];
    return data;
  };

  const handleCountryChange = (event) => {
    const selectedCountryName = event?.target?.value;
    const countryData = Object.values(countries).filter((c) => {
      if (c.id === selectedCountryName) {
        return c;
      }
    });
    setSelectedCountry(countryData[0]);
    setSelectedState({});
  };

  const handleStateChange = (event) => {
    const selectedStateName = event?.target?.value;
    let country;
    if (!selectedCountry) {
      country = Object.values(countries).filter((c) => {
        if (c.id === personalDetails?.country) {
          return c;
        }
      });
    }
    const selCountry = selectedCountry || country[0];
    selCountry.states;
    const stateData = Object.values(selCountry.states).filter((c) => {
      if (c.id === selectedStateName) {
        return c;
      }
    });
    setSelectedState(stateData[0]);
  };
  const countryData = selectedCountry || getStateAndCities().country;
  const stateData = selectedState || getStateAndCities().state;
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
              value={value}
              error={!!errors.country}
              label={locales[language].COUNTRY}
              helperText={errors.country ? errors.country.message : null}
            >
              {countries &&
                Object.values(countries).map((option) => (
                  <MenuItem key={option.id} id={option.id} value={option.id} sx={{ minWidth: "100%" }}>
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
              value={value}
              error={!!errors.state}
              label={locales[language].STATE}
              helperText={errors.state ? errors.state.message : null}
            >
              {countryData &&
                countryData?.states &&
                Object.values(countryData?.states).map((option) => (
                  <MenuItem key={option.id} value={option.id} sx={{ minWidth: "100%" }}>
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
              value={value}
              error={!!errors.city}
              label={locales[language].CITY}
              helperText={errors.city ? errors.city.message : null}
            >
              {stateData &&
                stateData.cities &&
                Object.values(stateData.cities).map((option) => (
                  <MenuItem key={option.id} value={option.id} sx={{ minWidth: "100%" }}>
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
