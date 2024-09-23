import React, { lazy, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Grid, Button, Checkbox, Autocomplete, TextField, InputLabel, CircularProgress } from "@mui/material";
import { recursiveOptions, dayOfWeek, successMessage, DATE_CONFIG } from "@config/app-config";
import { locales } from "@translations";
import { timeSlots, convertTimeToAMPM } from "@utils/countDownTimer";
import { convertTimeTo24Hour } from "@utils/date";
import { getCountryCodeByLocationId } from "@utils/common";
import { showSnackBar } from "@redux/slices/global";
import { createAvailability } from "@redux/slices/standardAvailability.slice.js";
import sicon from "@assets/images/svg/sicon.svg";
import micon from "@assets/images/svg/micon.svg";
import wicon from "@assets/images/svg/wicon.svg";
import ticon from "@assets/images/svg/ticon.svg";
import ficon from "@assets/images/svg/ficon.svg";
import siconselected from "@assets/images/svg/siconselected.svg";
import miconselected from "@assets/images/svg/miconselected.svg";
import wiconselected from "@assets/images/svg/wiconselected.svg";
import ticonselected from "@assets/images/svg/ticonselected.svg";
import ficonselected from "@assets/images/svg/ficonselected.svg";
import moment from "moment";
import find from "lodash.find";
import map from "lodash.map";
import filter from "lodash.filter";
// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

const CreateAvailabilityDialog = ({ isOpen, onClose, locationId, employeeId, selectedDay, timezone }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const [isLoading, setLoading] = useState(false);
  const [inputList, setInputList] = useState([{ startTime: "", endTime: "", endTimeGreater: false, helperText: "" }]);
  const countryCode = getCountryCodeByLocationId(locationId);
  const daysCheckBoxes = [
    {
      name: dayOfWeek.SUNDAY,
      icon: sicon,
      iconChecked: siconselected,
      readOnly: false,
      isChecked: false,
      date: "05-07-2023"
    },
    {
      name: dayOfWeek.MONDAY,
      icon: micon,
      iconChecked: miconselected,
      readOnly: false,
      isChecked: false,
      date: "05-08-2023"
    },
    {
      name: dayOfWeek.TUESDAY,
      icon: ticon,
      iconChecked: ticonselected,
      readOnly: false,
      isChecked: false,
      date: "05-09-2023"
    },
    {
      name: dayOfWeek.WEDNESDAY,
      icon: wicon,
      iconChecked: wiconselected,
      readOnly: false,
      isChecked: false,
      date: "05-10-2023"
    },
    {
      name: dayOfWeek.THRUSDAY,
      icon: ticon,
      iconChecked: ticonselected,
      readOnly: false,
      isChecked: false,
      date: "05-11-2023"
    },
    {
      name: dayOfWeek.FRIDAY,
      icon: ficon,
      iconChecked: ficonselected,
      readOnly: false,
      isChecked: false,
      date: "05-12-2023"
    },
    {
      name: dayOfWeek.SATURDAY,
      icon: sicon,
      iconChecked: siconselected,
      readOnly: false,
      isChecked: false,
      date: "05-13-2023"
    }
  ];

  const [daysCheckBoxesData, setDaysCheckBoxesData] = useState(daysCheckBoxes);

  const handleClose = () => {
    onClose();
  };
  const validateTimeRange = (inputList) => {
    const validateData = map(inputList, (input, value) => {
      if (input.startTime === "" || input.endTime === "") {
        return { status: false, message: locales[language].REQUIRED_START_END_TIME };
      }
      if (input.endTimeGreater === true) {
        return { status: false, message: locales[language].END_TIME_GREATER_START_TIME };
      }
      return { status: true };
    });
    const resultCheck = find(validateData, (data, value) => {
      return data.status === false;
    });
    if (resultCheck) {
      return resultCheck;
    }
    return { status: true };
  };
  const onSubmit = () => {
    setLoading(true);
    const dayCheck = find(daysCheckBoxesData, (day, value) => {
      return day.isChecked === true;
    });
    if (!dayCheck) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Atlest one day should be selected",
          type: "info"
        })
      );
      setLoading(false);
      return;
    }
    const validateTime = validateTimeRange(inputList);
    if (!validateTime.status) {
      dispatch(
        showSnackBar({
          open: true,
          message: validateTime.message,
          type: "info"
        })
      );
      setLoading(false);
      return;
    }
    const timeSlots = map(inputList, (timeSlot) => {
      if(countryCode !== "UK") {
        return {
          startTime: convertTimeTo24Hour(timeSlot.startTime),
          endTime: convertTimeTo24Hour(timeSlot.endTime)
        };
      }
      return {
        startTime: timeSlot.startTime,
        endTime: timeSlot.endTime
      };
    });
    let avalabilities = map(daysCheckBoxesData, (daysData) => {
      if (daysData.isChecked) {
        return {
          dayOfWeek: daysData.name,
          timeSlots
        };
      }
    });
    avalabilities = filter(avalabilities, function (param) {
      return param !== undefined;
    });

    const payload = {
      empWorkingHours: [
        {
          id: employeeId,
          employeeId,
          locationId,
          avalabilities,
          createdBy
        }
      ]
    };
    dispatch(createAvailability(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.avaliablityCreated,
            type: "success"
          })
        );
        setLoading(false);
        onClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setLoading(false);
        onClose();
      });
  };

  const handleRepeatClick = (type) => {
    switch (type) {
      case recursiveOptions.REPEAT_ON:
        setDaysCheckBoxesData(
          daysCheckBoxesData.map((checkboxData) => {
            checkboxData.readOnly = false;
            checkboxData.isChecked = false;
            return checkboxData;
          })
        );
        break;
      case recursiveOptions.WORK_WEEK:
        setDaysCheckBoxesData(
          daysCheckBoxesData.map((checkboxData) => {
            if (checkboxData.name === dayOfWeek.SUNDAY || checkboxData.name === dayOfWeek.SATURDAY) {
              checkboxData.isChecked = false;
              checkboxData.readOnly = true;
            } else {
              checkboxData.isChecked = true;
              checkboxData.readOnly = true;
            }
            return checkboxData;
          })
        );
        break;
      case recursiveOptions.REPEAT_DAILY:
        setDaysCheckBoxesData(
          daysCheckBoxesData.map((checkboxData) => {
            checkboxData.isChecked = true;
            checkboxData.readOnly = true;
            return checkboxData;
          })
        );
        break;
    }
  };
  const handleDayCheck = (checkboxName) => {
    setDaysCheckBoxesData(
      daysCheckBoxesData.map((checkboxData) => {
        if (checkboxName === checkboxData.name) {
          checkboxData.isChecked = !checkboxData.isChecked;
        }
        return checkboxData;
      })
    );
  };
  const validateEndTime = (index, event) => {
    let startTime ;
    let endTime;
    if(countryCode !== "UK") {
      startTime = convertTimeTo24Hour(inputList[index].startTime);
      endTime = convertTimeTo24Hour(inputList[index].endTime);
    } else {   
      startTime = inputList[index].startTime;
      endTime = inputList[index].endTime;
    }

    if (!moment(startTime, "HH:mm").isBefore(moment(endTime, "HH:mm"))) {
      inputList[index].endTimeGreater = true;
      inputList[index].helperText = "End Time must not be smaller then Start Time";
    } else {
      inputList[index].endTimeGreater = false;
      inputList[index].helperText = "";
    }
  };
  const handleInputChange = (index, name, value, event) => {
    const list = [...inputList];
    list[index][name] = value;
    setInputList(list);
  };

  // handle click event of the Remove button
  const handleRemoveClick = (index) => {
    const list = [...inputList];
    list.splice(index, 1);
    setInputList(list);
  };

  // handle click event of the Add button
  const handleAddClick = () => {
    setInputList([...inputList, { startTime: "", endTime: "" }]);
  };

  return (
    <DialogPopup
      fullWidth
      maxWidth="md"
      open={isOpen}
      onClose={handleClose}
      loading={isLoading}
      aria-labelledby="responsive-dialog-title"
      title="Add Availability"
    >
      <Box component="div" sx={{ mt: 6 }}>
        <Grid container spacing={1} sx={{ textAlign: "center" }}>
          <Grid item xs={6} md={4}>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => handleRepeatClick(recursiveOptions.REPEAT_ON)}
            >
              Repeat On
            </Button>
          </Grid>
          <Grid item xs={6} md={4}>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => handleRepeatClick(recursiveOptions.WORK_WEEK)}
            >
              Repeat Work Week
            </Button>
          </Grid>
          <Grid item xs={6} md={4}>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => handleRepeatClick(recursiveOptions.REPEAT_DAILY)}
            >
              Repeat Daily
            </Button>
          </Grid>
        </Grid>

        <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
          {daysCheckBoxesData.map((dayCheckBox, idx) => {
            return (
              <>
                <Checkbox
                  icon={<img src={dayCheckBox.icon} />}
                  checkedIcon={<img src={dayCheckBox.iconChecked} />}
                  checked={dayCheckBox.isChecked}
                  onChange={() => handleDayCheck(dayCheckBox.name)}
                  disabled={dayCheckBox.readOnly}
                />
              </>
            );
          })}
        </Grid>
        <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
          {inputList.map((x, i) => {
            return (
              <>
                <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <Autocomplete
                    freeSolo
                    options={countryCode !== "UK" ? timeSlots.map(convertTimeToAMPM) : timeSlots}
                    onChange={(event, value) => {
                      handleInputChange(i, "startTime", value, event);
                    }}
                    value={x.startTime}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={locales[language].START_TIME}
                        variant="outlined"
                        sx={{ width: 180, marginRight: "12px" }}
                        inputProps={{
                          ...params.inputProps,
                          readOnly: true,
                          tabIndex: -1
                        }}
                      />
                    )}
                  />

                  <Autocomplete
                    freeSolo
                    options={countryCode !== "UK" ? timeSlots.map(convertTimeToAMPM) : timeSlots }
                    onChange={(event, value) => {
                      handleInputChange(i, "endTime", value, event);
                      validateEndTime(i, event);
                    }}
                    value={x.endTime}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        error={x.endTimeGreater}
                        helperText={x.helperText}
                        label={locales[language].END_TIME}
                        variant="outlined"
                        sx={{ width: 180, marginRight: "12px" }}
                        inputProps={{
                          ...params.inputProps,
                          readOnly: true,
                          tabIndex: -1
                        }}
                      />
                    )}
                  />
                  <Grid container direction={"column"} spacing={1}>
                    <Grid item xs={6} md={4}>
                      {inputList.length - 1 === i && (
                        <InputLabel
                          sx={{
                            marginLeft: "8px"
                          }}
                          onClick={() => handleAddClick()}
                        >
                          ADD
                        </InputLabel>
                      )}
                    </Grid>
                    <Grid item xs={6} md={4}>
                      {inputList.length !== 1 && (
                        <InputLabel
                          sx={{
                            marginLeft: "8px"
                          }}
                          onClick={() => handleRemoveClick(i)}
                        >
                          Remove
                        </InputLabel>
                      )}
                    </Grid>
                  </Grid>
                </Box>
              </>
            );
          })}
        </Grid>
        <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
          {isLoading ? (
            <CircularProgress color="inherit" size={16} />
          ) : (
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => onSubmit()}
            >
              Done
            </Button>
          )}
        </Grid>
      </Box>
    </DialogPopup>
  );
};

export default CreateAvailabilityDialog;
