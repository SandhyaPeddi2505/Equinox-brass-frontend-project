import React from "react";
import { Box, Grid, Typography, TextField, InputAdornment, FormControl, Select, MenuItem } from "@mui/material";
import { GRATUITY, GRATUITY_PERCENTAGES, CUSTOM_GRATUITY } from "@config/app-config";
import CalendarStyles from "@pages/calendar/calendarStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { first as _first, get as _get } from "lodash";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import PropTypes from "prop-types";

function EditGratuity({
  gratuityType,
  currencyCode,
  setGratuityPercent,
  setGratuityType,
  handleCustomGratuityChange,
  customGratuityValue,
  gratuityPercent,
  setCustomGratuityValue
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const CUSTOM_GRATUITY_OPTIONS = [
    { key: currencyCode, value: _first(CUSTOM_GRATUITY)?.value },
    _get(CUSTOM_GRATUITY, `[1]`)
  ];
  const getDefaultSelection = (gratuity) => {
    switch (gratuity) {
      case GRATUITY.DOLLAR:
        return GRATUITY.CUSTOM_DOLLAR;
      case GRATUITY.PERCENT:
        return GRATUITY.CUSTOM_PERCENTAGE;
      case GRATUITY.CASH:
        return GRATUITY.CUSTOM_PERCENTAGE;
    }
  };
  return (
    <Grid item lg={12} md={12} sx={{ paddingTop: "10px" }}>
      <Box sx={{ display: "flex", gap: "8px" }}>
        {GRATUITY_PERCENTAGES &&
          GRATUITY_PERCENTAGES.length > 0 &&
          GRATUITY_PERCENTAGES?.map((item) => {
            return (
              <Box
                sx={
                  Number(gratuityPercent) === item
                    ? AppointmentStyles().gratuitySelected
                    : AppointmentStyles().gratuityCollapseBox
                }
                key={item}
                onClick={() => {
                  setGratuityType(GRATUITY.PERCENT);
                  setGratuityPercent(item);
                  setCustomGratuityValue("");
                }}
              >
                <Typography sx={CalendarStyles().smallFont}>
                  {item}
                  {GRATUITY.CUSTOM_PERCENTAGE}
                </Typography>
              </Box>
            );
          })}
        <TextField
          onFocus={() => {
            switch (gratuityType) {
              case GRATUITY.DOLLAR:
                return setGratuityType(GRATUITY.DOLLAR);
              case GRATUITY.PERCENT:
                return setGratuityType(GRATUITY.PERCENT);
              case GRATUITY.CASH:
                return setGratuityType(GRATUITY.PERCENT);
            }
          }}
          value={customGratuityValue}
          type="number"
          placeholder={locales[language].CUSTOM}
          onChange={handleCustomGratuityChange}
          InputProps={{
            sx: { padding: "0px", height: "33px", fontSize: "11px" },
            min: "0",
            step: "0.01",
            endAdornment: (
              <InputAdornment position="end">
                <FormControl>
                  <Select
                    value={getDefaultSelection(gratuityType)}
                    onChange={(e) => {
                      if (e.target.value) {
                        setCustomGratuityValue(10);
                        setGratuityPercent(10);
                        if (e.target.value === GRATUITY.CUSTOM_PERCENTAGE) {
                          setGratuityType(GRATUITY.PERCENT);
                        } else {
                          setGratuityType(GRATUITY.DOLLAR);
                        }
                      }
                    }}
                    labelId="select-label"
                    sx={CalendarStyles().customGratuityDropdown}
                    MenuProps={CommonStyleConstants().selectDropDownBG}
                  >
                    {CUSTOM_GRATUITY_OPTIONS &&
                      CUSTOM_GRATUITY_OPTIONS.length > 0 &&
                      CUSTOM_GRATUITY_OPTIONS.map((item) => {
                        return (
                          <MenuItem key={item?.value} value={item?.key}>
                            {item?.key}
                          </MenuItem>
                        );
                      })}
                  </Select>
                </FormControl>
              </InputAdornment>
            )
          }}
        />

        <Box
          sx={
            gratuityType === GRATUITY.CASH
              ? AppointmentStyles().gratuitySelected
              : AppointmentStyles().gratuityCollapseBox
          }
          onClick={() => {
            setGratuityType(GRATUITY.CASH);
            setGratuityPercent(0);
            setCustomGratuityValue(0);
          }}
        >
          <Typography sx={CalendarStyles().smallFont}> {locales[language].CASH}</Typography>
        </Box>
      </Box>
    </Grid>
  );
}
EditGratuity.propTypes = {
  gratuityType: PropTypes.string.isRequired,
  currencyCode: PropTypes.string.isRequired,
  setGratuityPercent: PropTypes.func.isRequired,
  setGratuityType: PropTypes.func.isRequired,
  handleCustomGratuityChange: PropTypes.func.isRequired,
  customGratuityValue: PropTypes.string,
  gratuityPercent: PropTypes.string.isRequired,
  setCustomGratuityValue: PropTypes.func.isRequired
};
export default EditGratuity;
