import { Grid, TextField } from "@mui/material";
import React, { useState } from "react";

import ClientStyles from "../../ClientStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { Controller } from "react-hook-form";
import MenuItem from "@mui/material/MenuItem";
import { errorMessage } from "@config/app-config";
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
      <Grid item lg={3} md={3}>
        <Controller
          name="country"
          control={control}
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
              SelectProps={ClientStyles().dropdownBackground}
            >
              {countries &&
                Object.values(countries).map((option) => (
                  <MenuItem key={option.id} id={option.id} value={option.id} sx={CommonStyleConstants().selectListItem}>
                    {option.name}
                  </MenuItem>
                ))}
            </TextField>
          )}
        />
      </Grid>
      <Grid item lg={3} md={3}>
        <Controller
          name="state"
          control={control}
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
              label={locales[language].STATE}
              SelectProps={ClientStyles().dropdownBackground}
            >
              {countryData &&
                countryData?.states &&
                Object.values(countryData?.states).map((option) => (
                  <MenuItem key={option.id} value={option.id} sx={CommonStyleConstants().selectListItem}>
                    {option.name}
                  </MenuItem>
                ))}
            </TextField>
          )}
        />
      </Grid>
      <Grid item lg={3} md={3}>
        <Controller
          name="city"
          control={control}
          rules={{
            required: locales[language].CITYREQUIRED,
            minLength: { value: 2, message: locales[language].MINCITYPATTERN },
            maxLength: { value: 15, message: locales[language].MAXCITYPATTERN }
          }}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={locales[language].CITY}
              variant="outlined"
              fullWidth
              sx={ClientStyles().dropdownBackground}
            />
          )}
        />
      </Grid>
    </>
  );
}

export default countryAndState;
