import { Box, Button, Dialog, DialogTitle, Divider, Paper, Radio, Typography } from "@mui/material";
import React, { useState } from "react";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import PropTypes from "prop-types";

const AddNotes = ({ isOpen, onClose }) => {
  const handleChange = (event) => {
    // handle radio button change
  };
  return (
    <>
      <Dialog fullWidth open={isOpen} onClose={onClose} maxWidth="sm">
        <Paper variant="outlined" sx={ClientStyles().dialogPaper}>
          <Box sx={ClientStyles().dialogTitle}>
            <DialogTitle id="customized-dialog-title">Add Notes</DialogTitle>
            <Close sx={{ color: (theme) => theme.palette.secondary.main, mt: 3, mr: 4 }} onClick={onClose}></Close>
          </Box>
          <Box sx={{ ml: 5, mr: 5 }}>
            <Divider sx={{ ml: 2, mr: 2 }}></Divider>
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
          <Button autoFocus sx={CommonStyleConstants().saveChangesButton}>
            Save
          </Button>
        </Paper>
      </Dialog>
    </>
  );
};
export default AddNotes;
