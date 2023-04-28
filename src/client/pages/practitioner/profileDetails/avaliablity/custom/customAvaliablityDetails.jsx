import React from "react";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {
  Box,
  Grid,
  Typography,
  FormGroup,
  FormControlLabel,
  Switch,
  Autocomplete,
  Paper,
  TextField,
  Button
} from "@mui/material";
const timeSlots = Array.from(new Array(24 * 2)).map(
  (_, index) => `${index < 20 ? "0" : ""}${Math.floor(index / 2)}:${index % 2 === 0 ? "00" : "30"}`
);
const CustomAvaliablityDetails = ({ setCustomDetailView }) => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={7}>
          <Typography variant="h6" sx={{ marginBottom: "24px" }}>
            Select Date
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
            <DatePicker label="Start Date" sx={{ width: 180, marginRight: "12px" }} />
            <DatePicker label="End Date" sx={{ width: 180 }} />
          </Box>
          <FormGroup aria-label="position" sx={{ marginBottom: "24px" }} row>
            <FormControlLabel
              value="start"
              control={<Switch color="primary" />}
              label="Day Off"
              labelPlacement="start"
            />
          </FormGroup>
          <Typography variant="h6" sx={{ marginBottom: "24px" }}>
            Enter Availability Time
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
            <Autocomplete
              id="disabled-options-demo"
              options={timeSlots}
              getOptionDisabled={(option) => option === timeSlots[0] || option === timeSlots[2]}
              sx={{ width: 180, marginRight: "12px" }}
              renderInput={(params) => <TextField {...params} label="Start Time" />}
            />
            <Autocomplete
              id="disabled-options-demo"
              options={timeSlots}
              getOptionDisabled={(option) => option === timeSlots[0] || option === timeSlots[2]}
              sx={{ width: 180 }}
              renderInput={(params) => <TextField {...params} label="End Time" />}
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                },
                marginBottom: "12px"
              }}
              onClick={() => setCustomDetailView(true)}
            >
              Cancle
            </Button>
          </Box>
        </Grid>
        <Grid item lg={5}>
          <Paper variant="outlined" sx={{ bgcolor: "#FAFAFA", borderRadius: "10px" }}>
            <DateCalendar sx={{ width: "100%" }} views={["day"]} />
            <Paper variant="outlined" sx={{ margin: "12px", padding: "8px" }}>
              Notes
              <Typography variant="body2" sx={{ paddingTop: "8px" }}>
                Xyx
              </Typography>
            </Paper>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default CustomAvaliablityDetails;
