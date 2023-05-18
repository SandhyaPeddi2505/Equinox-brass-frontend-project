import React, { lazy, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Grid, Button, Checkbox, Autocomplete, TextField, InputLabel, CircularProgress } from "@mui/material";
import { recursiveOptions, dayOfWeek, successMessage } from "@config/app-config";
import { locales } from "@translations";
import { timeSlots } from "@utils/countDownTimer";
import { showSnackBar } from "@redux/slices/global";
import { createAvailability } from "@redux/slices/standardAvailability.slice.js";
import moment from "moment";
import find from "lodash.find";
import map from "lodash.map";
import { getDurationBetweenTime } from "@utils/date";
// Import components
const DialogPopup = lazy(() => import("@components/dialog"));

//  Global variables
const UpdateAvailabilityDialog = ({
  isOpen,
  onClose,
  locationId,
  locationName,
  employeeId,
  selectedDay,
  slotStartTime,
  slotEndTime,
  slotDate
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [inputList, setInputList] = useState([{ startTime: "", endTime: "", endTimeGreater: false, helperText: "" }]);
  const [isStartTimeSet, setStartTime] = useState("");
  const [isEndTimeSet, setEndTime] = useState("");
  const [isEndLower, setEndTimeLower] = useState(false);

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
    if (isStartTimeSet === "" && isEndTimeSet === "") {
      dispatch(
        showSnackBar({
          open: true,
          message: "Please mention startTime and endTime ",
          type: "error"
        })
      );
      return;
    }

    const payload = {
      userId: 1,
      locationId: 1,
      date: slotDate,
      avalibaility: {
        currentSlot: {
          start: slotStartTime,
          end: slotEndTime
        },
        updatedSlot: {
          start: isStartTimeSet,
          end: isEndTimeSet
        }
      }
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
  useEffect(() => {
    setStartTime(slotStartTime);
    setEndTime(slotEndTime);
  }, []);
  useEffect(() => {
    calculateHours();
  }, [isStartTimeSet, isEndTimeSet]);

  const calculateHours = () => {
    const { duration } = getDurationBetweenTime(
      isStartTimeSet === "" ? slotStartTime : isStartTimeSet,
      isEndTimeSet === "" ? slotEndTime : isEndTimeSet
    );
    duration < 0 ? setEndTimeLower(true) : setEndTimeLower(false);
  };

  return (
    <DialogPopup
      fullWidth
      maxWidth="md"
      open={isOpen}
      onClose={handleClose}
      loading={isLoading}
      aria-labelledby="responsive-dialog-title"
      title="Edit Availability"
    >
      To edit your availability for location {locationName} please select the start time and end time
      <Box component="div" sx={{ mt: 6 }}>
        <Grid container spacing={1} sx={{ justifyContent: "center", marginTop: "12px" }}>
          <>
            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <Autocomplete
                freeSolo
                options={timeSlots}
                onChange={(event, value) => {
                  value ? setStartTime(value) : setStartTime("");
                }}
                value={slotStartTime}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={locales[language].START_TIME}
                    variant="outlined"
                    sx={{ width: 180, marginRight: "12px" }}
                  />
                )}
              />

              <Autocomplete
                freeSolo
                options={timeSlots}
                onChange={(event, value) => {
                  value ? setEndTime(value) : setEndTime("");
                }}
                value={slotEndTime}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    error={isEndLower}
                    helperText={isEndLower === true ? locales[language].END_TIME_GREATER_START_TIME : ""}
                    label={locales[language].END_TIME}
                    variant="outlined"
                    sx={{ width: 180, marginRight: "12px" }}
                  />
                )}
              />
            </Box>
          </>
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

export default UpdateAvailabilityDialog;
