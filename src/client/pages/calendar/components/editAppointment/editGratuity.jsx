import React from "react";
import { Box, Grid, Typography, TextField, InputAdornment, FormControl, Select, MenuItem } from "@mui/material";
import { GRATUITY, GRATUITY_PERCENTAGES, CUSTOM_GRATUITY } from "@config/app-config";
import CalendarStyles from "@pages/calendar/calendarStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { first as _first, get as _get } from "lodash";

export default function EditGratuity({
  gratuity,
  setGratuity,
  currencyCode,
  setCustomGratuityType,
  handleCustomGratuityChange,
  customGratuityValue
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const CUSTOM_GRATUITY_OPTIONS = [
    { key: currencyCode, value: _first(CUSTOM_GRATUITY)?.value },
    _get(CUSTOM_GRATUITY, `[1]`)
  ];

  return (
    <>
      <Grid item lg={12} md={12} sx={{ paddingTop: "10px" }}>
        <Box sx={{ display: "flex", gap: "8px" }}>
          {GRATUITY_PERCENTAGES &&
            GRATUITY_PERCENTAGES.length > 0 &&
            GRATUITY_PERCENTAGES?.map((item) => {
              return (
                <Box
                  sx={gratuity === item ? CalendarStyles().gratuitySelected : CalendarStyles().gratuityCollapseBox}
                  key={item}
                  onClick={() => {
                    setGratuity(item);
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
            onClick={() => {
              setGratuity(GRATUITY.CUSTOM);
            }}
            value={customGratuityValue}
            type="number"
            placeholder={locales[language].CUSTOM}
            onChange={(e) => handleCustomGratuityChange(e)}
            InputProps={{
              sx: { padding: "0px", height: "33px", fontSize: "11px" },
              min: "0",
              step: "0.01",
              endAdornment: (
                <InputAdornment position="end">
                  <FormControl>
                    <Select
                      onClick={() => {
                        setGratuity(GRATUITY.CUSTOM);
                      }}
                      labelId="select-label"
                      onChange={(e) => {
                        setCustomGratuityType(e.target.value);
                      }}
                      sx={CalendarStyles().customGratuityDropdown}
                      MenuProps={CommonStyleConstants().selectDropDownBG}
                    >
                      {CUSTOM_GRATUITY_OPTIONS &&
                        CUSTOM_GRATUITY_OPTIONS.length > 0 &&
                        CUSTOM_GRATUITY_OPTIONS.map((item) => {
                          return (
                            <MenuItem key={item.value} value={item.key}>
                              {item.key}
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
              gratuity === GRATUITY.CASH
                ? CalendarStyles().cashGratuitySelected
                : CalendarStyles().cashGratuityCollapseBox
            }
            onClick={() => {
              setGratuity(GRATUITY.CASH);
            }}
          >
            <Typography sx={CalendarStyles().smallFont}> {locales[language].CASH}</Typography>
          </Box>
        </Box>
      </Grid>
    </>
  );
}
