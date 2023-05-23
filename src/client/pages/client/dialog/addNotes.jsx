import { Box, Button, Dialog, DialogTitle, Divider, Paper, Radio, Typography } from "@mui/material";
import React, { useState } from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import PropTypes from "prop-types";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const AddNotes = ({ isOpen, onClose }) => {
  const globalReducer = useSelector((state) => state.globalReducer);

  const { language } = globalReducer;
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
            <Close sx={ClientStyles().notesCloseButton} onClick={onClose}></Close>
          </Box>
          <Divider sx={ClientStyles().notesDevider}></Divider>
          <Typography sx={ClientStyles().addNotesDesc}>{locales[language].ADD_NOTE_DESC}</Typography>
          <Box sx={{ marginLeft: "10px" }}>
            <Radio
              onChange={handleChange}
              label="Everyone"
              value="end"
              name="radio-buttons"
              sx={ClientStyles().radioButtonStyle}
            />
            <br />
            <Radio
              onChange={handleChange}
              value="Selected Practitioner"
              name="radio-buttons"
              inputProps={{ "aria-label": "A" }}
              label="Selected Practitioner"
              sx={ClientStyles().radioButtonStyle}
            />
            <br />
            <Radio
              onChange={handleChange}
              value="Preferred Practitioner"
              name="radio-buttons"
              inputProps={{ "aria-label": "A" }}
              label="Preferred Practitioner"
              sx={ClientStyles().radioButtonStyle}
            />
            <br />
            <Radio
              onChange={handleChange}
              value="All Practitioner"
              name="radio-buttons"
              inputProps={{ "aria-label": "A" }}
              label="All Practitioner"
              sx={ClientStyles().radioButtonStyle}
            />
          </Box>
          <br />
          <Button autoFocus sx={ClientStyles().notesSaveButton}>
            Save
          </Button>
        </Paper>
      </Dialog>
    </>
  );
};
export default AddNotes;
