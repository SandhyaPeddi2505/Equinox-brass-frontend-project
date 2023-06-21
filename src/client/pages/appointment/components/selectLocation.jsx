import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Controller } from "react-hook-form";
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
import { masterLocationsById, masterAllLocations } from "@redux/slices/master.slice";

const SelectLocation = ({
  selectedCustomer,
  selectedStates,
  setSelectedStates,
  locations,
  setFormSelected,
  formSelected,
  setLoading,
  formEditMode,
  preferredLocationID,
  getValues,
  control,
  errors,
  register
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [locationData, setLocationData] = useState(null);
  const [allLocation, setAllLocation] = useState(null);
  const [preferredLocationName, setPreferredLocationName] = useState("");
  const [showUserLocation, setShowUserLocation] = useState(true);
  const { clientId } = selectedCustomer;

  useEffect(() => {
    if (formEditMode) {
      setPreferredLocationName(formSelected.location);
    }
  }, [formEditMode]);

  useEffect(() => {
    dispatch(masterLocationsById(clientId)).then((resp) => {
      setLocationData(resp?.payload?.data);
    });
  }, [clientId]);

  useEffect(() => {
    dispatch(masterAllLocations()).then((resp) => {
      setAllLocation(resp?.payload?.data);
    });
  }, []);

  return (
    <>
      <Box sx={AppointmentStyles().newAppointmentBox}>
        <Typography sx={AppointmentStyles().preferenceDialogTitle}>{locales[language].SELECT_LOCATION}</Typography>
        <Typography sx={AppointmentStyles().selectLocDesc}>{locales[language].SELECT_LOCATION_TO_CONTINUE}</Typography>
        <Controller
          name="selectedLocation"
          control={control}
          defaultValue={null}
          render={({ field }) => (
            <Autocomplete
              {...field}
              id="disabled-options-demo"
              freeSolo
              clearIcon={""}
              options={allLocation}
              getOptionLabel={(option) => option.name}
              sx={{ width: 540, marginRight: "12px" }}
              value={preferredLocationName.id}
              onChange={(e, v, reason) => {
                if (v) {
                  setSelectedStates({ ...selectedStates, location: v });
                  setPreferredLocationName(v);
                  setShowUserLocation(false);
                }
                if (reason === "clear") {
                  setPreferredLocationName({});
                  setShowUserLocation(true);
                }
              }}
              renderOption={(props, option) => (
                <li {...props} key={option.id}>
                  {option.name}
                </li>
              )}
              renderInput={(params) => <TextField {...params} size="small" label="Search Location" />}
            />
          )}
        />
        {preferredLocationName.notes && (
          <Typography
            sx={AppointmentStyles().selectLocDesc}
            dangerouslySetInnerHTML={{
              __html: `Notes: ${preferredLocationName && preferredLocationName.notes}`
            }}
          />
        )}
        {showUserLocation && clientId && (
          <Paper variant="outlined" elevation={0} sx={AppointmentStyles().selectLocationPaper}>
            <FormControl sx={AppointmentStyles().widthFull}>
              <Controller
                name="selectedLocation"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    defaultValue="female"
                    name="radio-buttons-group"
                  >
                    {locationData &&
                      locationData.map((item) => (
                        <Box sx={AppointmentStyles().flexSpaceBetween} key={item.id}>
                          <FormControlLabel
                            value={item.id}
                            control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                            label={item.locationName}
                          />
                          <Typography sx={AppointmentStyles().locationRadioInfo}>{item.type}</Typography>
                        </Box>
                      ))}
                  </RadioGroup>
                )}
              />
            </FormControl>
          </Paper>
        )}
      </Box>
    </>
  );
};

export default SelectLocation;
