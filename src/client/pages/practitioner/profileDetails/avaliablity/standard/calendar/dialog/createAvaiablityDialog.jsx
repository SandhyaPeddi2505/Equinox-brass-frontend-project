import React, { lazy, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Grid,
  FormControlLabel,
  Button,
  Checkbox,
  FormGroup,
  Autocomplete,
  TextField,
  InputLabel,
  Paper,
  Stack
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { recursiveOptions, dayOfWeek } from "@config/app-config";
import { locales } from "@translations";
import { timeSlots } from "@utils/countDownTimer";
import sicon from "@assets/images/svg/sicon.svg";
import siconselected from "@assets/images/svg/siconselected.svg";
import moment from "moment";
// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

//  Global variables
const CreateAvaiablityDialog = ({ isOpen, onClose }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [inputList, setInputList] = useState([{ startTime: "", endTime: "" }]);
  const daysCheckBoxes = [
    { name: dayOfWeek.SUNDAY, icon: sicon, iconChecked: siconselected, readOnly: false, isChecked: false },
    { name: dayOfWeek.MONDAY, icon: sicon, iconChecked: siconselected, readOnly: false, isChecked: false },
    { name: dayOfWeek.TUESDAY, icon: sicon, iconChecked: siconselected, readOnly: true, isChecked: true },
    { name: dayOfWeek.WEDNESDAY, icon: sicon, iconChecked: siconselected, readOnly: false, isChecked: false },
    { name: dayOfWeek.THRUSDAY, icon: sicon, iconChecked: siconselected, readOnly: false, isChecked: false },
    { name: dayOfWeek.FRIDAY, icon: sicon, iconChecked: siconselected, readOnly: false, isChecked: false },
    { name: dayOfWeek.SATURDAY, icon: sicon, iconChecked: siconselected, readOnly: false, isChecked: false }
  ];

  const [daysCheckBoxesData, setDaysCheckBoxesData] = useState(daysCheckBoxes);
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      daysCheckBoxesData,
      inputList
    }
  });
  const handleClose = () => {
    onClose();
  };
  const [isRepeatOn, setRepeatOn] = useState(true);
  const [isStartTimeSet, setStartTime] = useState(false);
  const [isEndTimeSet, setEndTime] = useState(false);

  const onSubmit = (data) => {
    console.log("data ", document.getElementById("startTime0"));
    // console.log("daysCheckBoxesData ", daysCheckBoxesData);
    // console.log("inputList ", inputList);
    // dispatch(createUser(data))
    //   .unwrap()
    //   .then((resp) => {
    //     dispatch(
    //       showSnackBar({
    //         open: true,
    //         message: successMessage.userCreated,
    //         type: "success"
    //       })
    //     );
    //     dispatch(userList());
    //     reset();
    //     setLoading(false);
    //     onClose();
    //   })
    //   .catch((err) => {
    //     dispatch(
    //       showSnackBar({
    //         open: true,
    //         message: err.message,
    //         type: "error"
    //       })
    //     );
    //     dispatch(userList());
    //     reset();
    //     setLoading(false);
    //     onClose();
    //   });
  };
  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  useState(() => {
    console.log("CHnaged", daysCheckBoxesData);
  }, [daysCheckBoxesData]);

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
    console.log("Event ", event);
    console.log("list ", inputList);
    console.log("list ", inputList[index]);
    if (!moment(inputList[index].startTime, "HH:mm").isBefore(moment(inputList[index].endTime, "HH:mm"))) {
      // event.target.error = true;
      console.log("Wrong Date Time", event.target);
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
        <form onSubmit={handleSubmit(onSubmit)}>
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
                <Controller
                  key={idx}
                  name={dayCheckBox.name}
                  control={control}
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <FormGroup onChange={onChange} value={value}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            icon={<img src={dayCheckBox.icon} />}
                            checkedIcon={<img src={dayCheckBox.iconChecked} />}
                            checked={dayCheckBox.isChecked}
                            onChange={() => handleDayCheck(dayCheckBox.name)}
                            disabled={dayCheckBox.readOnly}
                          />
                        }
                        {...label}
                      />
                    </FormGroup>
                  )}
                />
              );
            })}
          </Grid>
          <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
            {inputList.map((x, i) => {
              return (
                <>
                  <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <Controller
                      control={control}
                      name={"startTime"}
                      rules={{
                        required: "Please enter something"
                      }}
                      render={({ field: { onChange, value } }) => (
                        <Autocomplete
                          freeSolo
                          options={timeSlots}
                          onChange={(event, value) => {
                            handleInputChange(i, "startTime", value, event);
                          }}
                          value={x.startTime}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label={locales[language].START_TIME}
                              variant="outlined"
                              onChange={onChange}
                              sx={{ width: 180, marginRight: "12px" }}
                            />
                          )}
                        />
                      )}
                    />

                    <Controller
                      control={control}
                      name={"endTime"}
                      rules={{
                        required: "Please enter something"
                      }}
                      render={({ field: { onChange, value } }) => (
                        <Autocomplete
                          freeSolo
                          options={timeSlots}
                          onChange={(event, value) => {
                            handleInputChange(i, "endTime", value, event);
                            validateEndTime(i, event);
                          }}
                          value={x.endTime}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label={locales[language].END_TIME}
                              variant="outlined"
                              onChange={onChange}
                              sx={{ width: 180, marginRight: "12px" }}
                            />
                          )}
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
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={handleSubmit(onSubmit)}
            >
              Done
            </Button>
          </Grid>
        </form>
      </Box>
    </DialogPopup>
  );
};

export default CreateAvaiablityDialog;
