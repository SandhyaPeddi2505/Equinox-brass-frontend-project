import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  Autocomplete,
  Typography,
  TextField,
  Box,
  Divider,
  Paper,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup
} from "@mui/material";
import { find as _find } from "lodash";
import { locales } from "@translations";
import customerServices from "@assets/images/customer-services.jpg";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locationsList } from "@redux/slices/locations.slice";

const SelectLocation = ({
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [locationData, setLocationData] = useState(null);
  const [preferredLocationName, setPreferredLocationName] = useState("");

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  useEffect(() => {
    dispatch(locationsList()).then((resp) => {
      setLocationData(resp?.payload?.data);
    });
  }, []);
  console.log(locations, "location data");
  return (
    <>
      <Box sx={AppointmentStyles().newAppointmentBox}>
        <Typography sx={AppointmentStyles().preferenceDialogTitle}>Select Location</Typography>
        <Typography sx={AppointmentStyles().selectLocDesc}>Please select location to continue</Typography>
        <Autocomplete
          id="disabled-options-demo"
          freeSolo
          value={{ locationName: preferredLocationName }}
          options={locations}
          sx={{ width: 540, marginRight: "12px" }}
          getOptionLabel={(option) => option.locationName}
          onChange={(e, v) => {
            if (v) {
              setFormSelected((prevData) => ({
                ...prevData,
                locationID: v.id,
                location: v.locationName
              }));
              setPreferredLocationName(v.locationName);
            }
          }}
          renderOption={(props, option) => (
            <li {...props} key={option.id}>
              {option.locationName}
            </li>
          )}
          renderInput={(params) => <TextField {...params} size="small" label="Search Location" />}
        />
        <Paper variant="outlined" elevation={0} sx={AppointmentStyles().selectLocationPaper}>
          <FormControl sx={AppointmentStyles().widthFull}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="female"
              name="radio-buttons-group"
            >
              <Box sx={AppointmentStyles().flexSpaceBetween}>
                <FormControlLabel
                  value="female"
                  control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                  label="Dallas Market Place"
                />
                <Typography sx={AppointmentStyles().locationRadioInfo}>Default Location</Typography>
              </Box>
            </RadioGroup>
          </FormControl>
          <Divider sx={AppointmentStyles().dividerStyle} />
          <FormControl sx={AppointmentStyles().widthFull}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="female"
              name="radio-buttons-group"
            >
              <Box sx={AppointmentStyles().flexSpaceBetween}>
                <FormControlLabel
                  value="male"
                  control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                  label="Bond Street"
                />
                <Typography sx={AppointmentStyles().locationRadioInfo}>Frequently visited Location</Typography>
              </Box>
            </RadioGroup>
          </FormControl>
          <Divider sx={AppointmentStyles().dividerStyle} />
          <FormControl sx={AppointmentStyles().widthFull}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="female"
              name="radio-buttons-group"
            >
              <Box sx={AppointmentStyles().flexSpaceBetween}>
                <FormControlLabel
                  value="other"
                  control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                  label="Princeton"
                />
                <Typography sx={AppointmentStyles().locationRadioInfo}>Frequently visited Location</Typography>
              </Box>
            </RadioGroup>
          </FormControl>
          <Divider sx={AppointmentStyles().dividerStyle} />
          <FormControl sx={AppointmentStyles().widthFull}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="female"
              name="radio-buttons-group"
            >
              <Box sx={AppointmentStyles().flexSpaceBetween}>
                <FormControlLabel
                  value="other"
                  control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                  label="Other"
                />
                <Typography sx={AppointmentStyles().locationRadioInfo}>Frequently visited Location</Typography>
              </Box>
            </RadioGroup>
          </FormControl>
        </Paper>
      </Box>
    </>
  );
};

export default SelectLocation;
