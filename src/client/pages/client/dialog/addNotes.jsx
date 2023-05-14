import React, { useState } from "react";
import { Box, Button, Dialog, DialogTitle, Paper, Typography, Radio } from "@mui/material";

import { Close } from "@mui/icons-material";
import PropTypes from "prop-types";
import ServiceStyles from "../ClientStyleConstants";
const AddNotes = ({ isOpen, onClose }) => {
  //   const [selectedValue, setSelectedValue] = React.useState("a");

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };
  return (
    <>
      <Dialog fullWidth open={isOpen} onClose={onClose} maxWidth="sm">
        <Paper variant="outlined" sx={ServiceStyles().dialogPaper}>
          <Box sx={ServiceStyles().dialogTitle}>
            <DialogTitle id="customized-dialog-title">Add Notes</DialogTitle>
            <Close sx={{ color: (theme) => theme.palette.secondary.main, mt: 3, mr: 4 }} onClick={onClose}></Close>
          </Box>
          <Box sx={{ ml: 5, mr: 5 }}>
            <hr />
          </Box>

          <Typography>To add Notes please select one of the following Sharing options</Typography>
          <Radio onChange={handleChange} label="Everyone" value="end" name="radio-buttons" />
          <br></br>
          <Radio
            onChange={handleChange}
            value="Selected Practitioner"
            name="radio-buttons"
            inputProps={{ "aria-label": "A" }}
          />
          <br></br>
          <Radio
            onChange={handleChange}
            value="Preferred Practitioner"
            name="radio-buttons"
            inputProps={{ "aria-label": "A" }}
          />
          <br></br>
          <Radio
            onChange={handleChange}
            value="All Practitioner"
            name="radio-buttons"
            inputProps={{ "aria-label": "A" }}
          />
          <Button autoFocus sx={ServiceStyles().noteButton}>
            Save
          </Button>
        </Paper>
      </Dialog>
    </>
  );
};
export default AddNotes;
