import { Box, Grid, Button, Dialog, DialogTitle, Divider, Paper, Radio, RadioGroup, Typography, FormLabel, FormControlLabel } from "@mui/material";
import React from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";

const AddNotes = ({ isOpen, onClose, sharingOptions, SaveSharingWith}) => {
  const onSubmit = (data) => {
    // Handle form submission
    SaveSharingWith(data.sharingOptions);
    reset()
  }
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  console.log('sharingOptions', sharingOptions);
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
          {/* <Box sx={{ marginLeft: "10px" }}>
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
          </Box> */}
          <form onSubmit={handleSubmit(onSubmit)}>

            <Grid item xs={8} md={6}>
              <Controller

                name="sharingOptions"
                control={control}
                rules={{ required: true }}
                render={({ field: { value, ...rest }, fieldState: { error } }) => (
                  <>
                    <RadioGroup row {...rest} value={String(value)} sx={{ p: 2 }}>
                      {sharingOptions &&
                        sharingOptions?.map((option) => (
                          <FormControlLabel value={option.id} control={<Radio />} label={option.sharingWith} />
                        ))}
                      {/* <FormControlLabel value="Everyone" control={<Radio />} label="Everyone" />
                      <FormControlLabel value="Selected Practitioner" control={<Radio />} label="Selected Practitioner" />
                      <FormControlLabel value="Preferred Practitioner" control={<Radio />} label="Preferred Practitioner" />
                      <FormControlLabel value="All Practitioner" control={<Radio />} label="All Practitioner" /> */}
                    </RadioGroup>
                    {error && <Box sx={ClientStyles().errorMessage}>This field is required.</Box>}
                  </>
                )}
              />
            </Grid>
            <br />
            <Button autoFocus  sx={ClientStyles().notesSaveButton} type="submit">
              Save
            </Button>
          </form>
        </Paper>
      </Dialog>
    </>
  );
};
export default AddNotes;
