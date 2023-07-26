import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
  Select
} from "@mui/material";
import React, { useState } from "react";
import AppointmentStyles from "../AppointmentStyleConstants";

import CloseIcon from "@mui/icons-material/Close";
import CalendarIcon from "@assets/images/svg/calendar-dark-icon.svg";
import ClockIcon from "@assets/images/svg/clock-dark-icon.svg";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import { get } from "lodash";
export default function AddOtherDialog(props) {
  const { event } = props;
  console.log(event.end);
  const [endTime, setEndTime] = useState(() => {
    const initialState = get(event, "end");
    return initialState;
  });
  const [startTime, setStartTime] = useState(() => {
    const initialState = get(event, "start");
    return initialState;
  });
  const [selectedMeetingType, setMeetingType] = useState(null);
  const [showError, setShowError] = useState(false);
  const durations = {
    0: { duration: 24, unit: "hr" },
    1: { duration: 30, unit: "min" },
    2: { duration: 60, unit: "min" }
  };

  const setDuration = (id) => {
    if (id === 1 || id === 2) {
      const durationToAdd = durations[id].duration;
      console.log(durationToAdd, "durationToAdd");
      const time = moment(startTime).add(durationToAdd, "minutes");
      setEndTime(time);
    } else {
      const start = moment(startTime).startOf("day");
      const end = moment(startTime).endOf("day");
      setStartTime(start);
      setEndTime(end);
    }
  };
  const otherMeetings = [
    { id: 1, name: "Meal Break" },
    { id: 2, name: "Team Meetings" },
    { id: 3, name: "Personal Engagements" }
  ];
  const handleChangeSelect = (event) => {
    console.log(event.target.value);
    setShowError(!showError);
    setMeetingType(event.target.value);
  };

  const submitDetails = () => {
    if (!selectedMeetingType) setShowError(!showError);
    const payload = {
      date: moment(startTime).format("YYYY-MM-DD"),
      startTime: moment(startTime).format("YYYY-MM-DD hh:mm:ss"),
      endTime: moment(endTime).format("YYYY-MM-DD hh:mm:ss"),
      trainerId: event?.resourceId || props?.trainerId,
      otherAppointentType: selectedMeetingType
      // otherAppointmentId: "2"
    };
    console.log(payload);
  };

  return (
    <>
      <Dialog
        fullWidth
        maxWidth="sm"
        open={open}
        aria-labelledby="responsive-dialog-title"
        sx={AppointmentStyles().otherAppointmentDialog}
      >
        <Paper variant="outlined" sx={AppointmentStyles().otherAppointmentDialogPaper}>
          <form>
            <Box>
              <DialogTitle id="responsive-dialog-title" sx={AppointmentStyles().otherAppointmentDialogTitleWrapper}>
                <Box sx={AppointmentStyles().otherAppointmentDialogWrapper}>
                  <Typography component="span" sx={AppointmentStyles().otherAppointmentDialogTitle}>
                    Block
                  </Typography>
                  <CloseIcon sx={AppointmentStyles().otherAppointmentDialogClose} onClick={props.close}></CloseIcon>
                </Box>
              </DialogTitle>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
              </Box>
              <DialogContent sx={AppointmentStyles().otherAppointmentDialogContentBg}>
                <Box sx={AppointmentStyles().otherAppointmentDialogContent}>
                  <Typography sx={AppointmentStyles().otherAppointmentDate}>
                    <img src={CalendarIcon} style={{ marginRight: "16px" }} />
                    {/* Mon, 10 April 2023 */}
                    {startTime ? moment(startTime).format("ddd, DD MMMM YYYY") : ""}
                  </Typography>
                  <Typography sx={AppointmentStyles().otherAppointmentDate}>
                    <img src={ClockIcon} style={{ marginRight: "16px" }} />
                    {startTime ? moment(startTime).format("hh:mm A") : ""} {"- "}
                    {endTime ? moment(endTime).format("hh:mm A") : ""}
                  </Typography>
                </Box>
                <Box sx={AppointmentStyles().otherAppointmentTabSection}>
                  <Button sx={AppointmentStyles().otherAppointmentTabButton} onClick={() => setDuration(0)}>
                    All Day
                  </Button>
                  <Button sx={AppointmentStyles().otherAppointmentTabButton} onClick={() => setDuration(1)}>
                    30 Min
                  </Button>
                  <Button sx={AppointmentStyles().otherAppointmentTabButtonActive} onClick={() => setDuration(2)}>
                    1Hr
                  </Button>
                </Box>
                <Box sx={{ marginBottom: "15px" }}>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Select Reason</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      onChange={handleChangeSelect}
                      label="Select Reason"
                    >
                      {otherMeetings.map((m) => {
                        return (
                          <MenuItem selected={m.name === selectedMeetingType} value={m.name}>
                            {m.name}
                          </MenuItem>
                        );
                      })}
                    </Select>
                    {showError&&<Typography>Please Select the reason.</Typography>}
                  </FormControl>
                </Box>
              </DialogContent>
              <DialogActions sx={{ justifyContent: "center" }}>
                <Button autoFocus sx={AppointmentStyles().otherAppointmentSubmitButton} onClick={submitDetails}>
                  Submit
                </Button>
              </DialogActions>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}
