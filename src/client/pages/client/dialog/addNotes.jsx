import { Box, Button, Dialog, DialogTitle, Divider, Paper, Radio, Typography } from "@mui/material";
import React, { useState } from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import PropTypes from "prop-types";

const AddNotes = ({ isOpen, onClose }) => {
  const handleChange = (event) => {
    // handle radio button change
  };
  return (
    <>
      <Dialog fullWidth open={isOpen} onClose={onClose} maxWidth="md" sx={ClientStyles().notesDialogBox}>
        <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <DialogTitle id="customized-dialog-title" sx={ClientStyles().addNotesTitle}>
              Add Notes
            </DialogTitle>
            <Close
              sx={{ color: (theme) => theme.palette.secondary.main, marginTop: "15px", marginRight: "20px" }}
              onClick={onClose}
            ></Close>
          </Box>
          <Divider sx={{ marginLeft: "24px", marginRight: "24px" }}></Divider>
          <Typography sx={ClientStyles().addNotesDesc}>
            To add Notes please select one of the following Sharing options
          </Typography>
          <Box sx={{ marginLeft: "10px" }}>
            <Radio
              onChange={handleChange}
              label="Everyone"
              value="end"
              name="radio-buttons"
              sx={ClientStyles().radioLabel}
            />
            <br />
            <Radio
              onChange={handleChange}
              value="Selected Practitioner"
              name="radio-buttons"
              inputProps={{ "aria-label": "A" }}
              label="Selected Practitioner"
              sx={ClientStyles().radioLabel}
            />
            <br />
            <Radio
              onChange={handleChange}
              value="Preferred Practitioner"
              name="radio-buttons"
              inputProps={{ "aria-label": "A" }}
              label="Preferred Practitioner"
              sx={ClientStyles().radioLabel}
            />
            <br />
            <Radio
              onChange={handleChange}
              value="All Practitioner"
              name="radio-buttons"
              inputProps={{ "aria-label": "A" }}
              label="All Practitioner"
              sx={ClientStyles().radioLabel}
            />
          </Box>
          <br />
          <Button autoFocus sx={ClientStyles().noteButton}>
            Save
          </Button>
        </Paper>
      </Dialog>
    </>
  );
};
export default AddNotes;
