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
import { masterAppointmentLocations } from "@redux/slices/master.slice";
// import { masterLocations } from "@redux/slices/master.slice";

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
  // const [allLoaction, setAllLocation] = useState(null);
  const [preferredLocationName, setPreferredLocationName] = useState("");

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  useEffect(() => {
    dispatch(masterAppointmentLocations()).then((resp) => {
      setLocationData(resp?.payload?.data);
    });
  }, []);
  // useEffect(() => {
  //   dispatch(masterLocations()).then((resp) => {
  //     setAllLocation(resp?.payload?.data);
  //   });
  // }, []);
  console.log(locationData, "location data");
  // console.log(allLoaction, "All location data");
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
              {/* {locationData &&
                locationData.map((item) => (
                  <Box sx={AppointmentStyles().flexSpaceBetween} key={item.id}>
                    <FormControlLabel
                      value={item.id}
                      control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                      label={item.locationName}
                    />
                    <Typography sx={AppointmentStyles().locationRadioInfo}>{item.type}</Typography>
                  </Box>
                ))} */}
            </RadioGroup>
          </FormControl>
          {/* <Divider sx={AppointmentStyles().dividerStyle} /> */}
        </Paper>
      </Box>
    </>
  );
};

export default SelectLocation;
