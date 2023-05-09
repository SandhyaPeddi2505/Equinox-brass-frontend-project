import * as React from "react";

import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography
} from "@mui/material";

import { Close } from "@mui/icons-material";
import PropTypes from "prop-types";
import ServiceStyles from "../main/ClientStyleConstants";
import { showSnackBar } from "@redux/slices/global";
import { useDispatch, useSelector } from "react-redux";
import { errorMessage, successMessage, REGEX} from "@config/app-config";
import { useForm, Controller } from "react-hook-form";
import { locales } from "@translations";

function SimpleDialog(props) {
  const {clientDialogopen ,dialogHandleClose} = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();

  const handleClose = () => {
    dialogHandleClose();
  };

  return (
    <Dialog
      fullWidth
      onClose={handleClose}
      open={clientDialogopen}
      maxWidth="lg"
      sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}
    >
      <Paper variant="outlined" sx={ServiceStyles().dialogPaper}>
        <Box sx={ServiceStyles().dialogTitle}>
          <DialogTitle id="customized-dialog-title">Add New Client</DialogTitle>
          <Close sx={{ color: (theme) => theme.palette.secondary.main, mt: 3, mr: 4 }} onClick={handleClose}></Close>
        </Box>
        <Box sx={{ ml: 5, mr: 5 }}>
          <hr />
        </Box>

        <Box sx={ServiceStyles().dialogBox}>
          <Grid container spacing={4}>
            <Grid item lg={6}>
              <TextField label="Name" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={6}>
              <TextField label="Last Name" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={6}>
              <TextField label="Default Location" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={3}>
              <TextField label="Gender" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={3}>
              <TextField label="Birth Date" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={6}>
              <TextField label="Address Line 1" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={6}>
              <TextField label="Address Line 2" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={3}>
              <FormControl sx={ServiceStyles().dialogTextField}>
                <InputLabel>Country</InputLabel>
                <Select label="Country">
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>{" "}
            </Grid>
            <Grid item lg={3}>
              <FormControl sx={ServiceStyles().dialogTextField}>
                <InputLabel>State</InputLabel>
                <Select label="State">
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>{" "}
            </Grid>
            <Grid item lg={3}>
              <FormControl sx={ServiceStyles().dialogTextField}>
                <InputLabel>City</InputLabel>
                <Select label="City">
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item lg={3}>
              <TextField label="Zip" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={3}>
              <TextField label="Phone Number" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={3}>
              <TextField label="Alternate Phone Number" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={6}>
              <TextField label="Email ID" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={6}>
              <TextField label="Alternate Email ID" variant="outlined" sx={ServiceStyles().dialogTextField} />
            </Grid>
            <Grid item lg={3}></Grid>
            <Grid item lg={3}>
              <Button variant="contained">Add New Client</Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired
};

export default function AddNewClient(props) {
  const {clientDialogopen, dialogHandleClose} =props;
  return (
    <div>
      <SimpleDialog clientDialogopen={clientDialogopen} dialogHandleClose={dialogHandleClose}  />
    </div>
  );
}
