import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Autocomplete,
  Box,
  FormControl,
  FormControlLabel,
  IconButton,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  ListItem
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { masterAllLocations, masterLocationsById } from "@redux/slices/master.slice";
import AppointmentStyles from "../AppointmentStyleConstants";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { constants } from "@config/app-config";
import { isEmpty } from "lodash";
import { locales } from "@translations";
import { Controller } from "react-hook-form";
import Backdrop from "@components/loader";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { isOptionEqualToValue } from "@utils/appointmentTabs";

const SelectLocation = ({
  selectedCustomer,
  selectedStates,
  handleClose,
  setSelectedStates,
  setPreferredLocationName,
  preferredLocationName,
  control,
  isFormEditMode,
  isDisableFormValues,
  handleLocationChange
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [locationData, setLocationData] = useState(null);
  const [allMasterLocations, setAllMasterLocations] = useState(null);
  const [showUserLocation, setShowUserLocation] = useState(true);
  const clientID = !isEmpty(selectedCustomer) ? selectedCustomer?.clientId : null;
  const [isLoading, setIsLoading] = useState(false);

  let selectedSPALocation = {};
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    selectedSPALocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }

  const isSkipRun = useRef(true);
  useEffect(() => {
    if (isSkipRun.current) {
      isSkipRun.current = false;
      return;
    }
    if (
      !isDisableFormValues &&
      !isEmpty(allMasterLocations) &&
      !isEmpty(selectedSPALocation) &&
      isEmpty(preferredLocationName)
    ) {
      const userLocation = {
        id: selectedSPALocation?.locationId,
        name: selectedSPALocation?.locationName
      };
      setSelectedStates({ location: { ...selectedSPALocation, ...userLocation } });
      setPreferredLocationName(userLocation);
    }
  }, [isDisableFormValues, preferredLocationName, selectedSPALocation, allMasterLocations]);

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    if (clientID && !isFormEditMode) {
      setIsLoading(true);
      dispatch(masterLocationsById(clientID))
        .then((resp) => {
          setIsLoading(false);
          if (resp?.payload?.data) {
            setLocationData(resp.payload.data);
          }
        })
        .catch((e) => {
          setIsLoading(false);
        });
    }
  }, [clientID, isFormEditMode]);

  const isSkipSecondRun = useRef(true);
  useEffect(() => {
    if (isSkipSecondRun.current) {
      isSkipSecondRun.current = false;
      return;
    }
    if (locationData && !isEmpty(locationData) && !selectedStates?.location) {
      const data = locationData.find((item) => item.type === constants.locationType);
      const defaultLocation = data || null;
      if (defaultLocation && !selectedStates?.location?.id) {
        setSelectedStates({
          ...selectedStates,
          location: defaultLocation
        });
        handleLocationChange();
      }
    }
  }, [locationData, selectedStates]);

  const isSkipDuplicateRun = useRef(true);
  useEffect(() => {
    if (isSkipDuplicateRun.current) {
      isSkipDuplicateRun.current = false;
      return;
    }
    dispatch(masterAllLocations()).then((resp) => {
      setAllMasterLocations(resp?.payload?.data);
    });
  }, []);

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <>
      <Box sx={AppointmentStyles().newAppointmentBox}>
        <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
          <Box>
            <Typography sx={AppointmentStyles().preferenceDialogTitle}>{locales[language].SELECT_LOCATION}</Typography>
            <Typography sx={AppointmentStyles().selectLocDesc}>
              {locales[language].SELECT_LOCATION_TO_CONTINUE}
            </Typography>
          </Box>
          <IconButton
            aria-label="close"
            color="inherit"
            onClick={handleClose}
            sx={AppointmentStyles().appointmentIconButton}
          >
            <CloseIcon sx={AppointmentStyles().appointmentClose} />
          </IconButton>
        </Box>
        <Controller
          name="selectedLocation"
          control={control}
          defaultValue={null}
          render={({ field }) => (
            <Autocomplete
              {...field}
              id="disabled-options-demo"
              clearIcon={""}
              noOptionsText={locales[language].NO_LOCATION}
              disabled={isDisableFormValues || isLoading}
              options={allMasterLocations || []}
              isOptionEqualToValue={isOptionEqualToValue}
              getOptionLabel={(option) => option?.name}
              ListboxProps={AppointmentStyles().dropdownItem}
              sx={{ width: 540, marginRight: "12px" }}
              value={preferredLocationName}
              onChange={(e, location, reason) => {
                if (location) {
                  setSelectedStates({ ...selectedStates, location });
                  setPreferredLocationName(location);
                  setShowUserLocation(false);
                  handleLocationChange();
                }
                if (reason === "clear") {
                  setSelectedStates({});
                  setPreferredLocationName(null);
                  setShowUserLocation(true);
                }
              }}
              renderOption={(props, option) => (
                <ListItem {...props} key={option?.id} sx={CommonStyleConstants().selectListItem}>
                  {option?.name}
                </ListItem>
              )}
              renderInput={(params) => <TextField {...params} size="small" label={locales[language].SEARCH_LOCATION} />}
            />
          )}
        />
        {!isEmpty(preferredLocationName) && (
          <Typography
            sx={AppointmentStyles().selectLocDescNote}
            dangerouslySetInnerHTML={{
              __html: `Note: ${preferredLocationName.notes || ""}`
            }}
          />
        )}
        {!isFormEditMode && showUserLocation && clientID && (
          <Paper variant="outlined" elevation={0} sx={AppointmentStyles().selectLocationPaper}>
            <FormControl sx={AppointmentStyles().widthFull}>
              <Controller
                name="selectedLocation"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    defaultValue=""
                    name="radio-buttons-group"
                  >
                    {!isEmpty(locationData) ? (
                      locationData.map((item) => (
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            height: "66px",
                            borderBottom: "0.50px solid rgba(116, 138, 161, 0.2)"
                          }}
                          key={item.id}
                        >
                          <FormControlLabel
                            value={item.id}
                            name="location"
                            control={<Radio disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />}
                            label={item.locationName}
                            checked={item.id === selectedStates?.location?.id}
                            onChange={() => {
                              setSelectedStates({ ...selectedStates, location: item });
                              setPreferredLocationName(null);
                              handleLocationChange();
                            }}
                          />
                          <Typography sx={AppointmentStyles().locationRadioInfo}>{item.type}</Typography>
                        </Box>
                      ))
                    ) : (
                      <Typography sx={AppointmentStyles().locationRadioInfo}>
                        {locales[language].NO_LOCATION}
                      </Typography>
                    )}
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
