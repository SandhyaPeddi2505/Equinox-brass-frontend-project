import {
  Box,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  Divider,
  Paper,
  Radio,
  RadioGroup,
  Typography,
  FormLabel,
  FormControlLabel
} from "@mui/material";
import React from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";

const AddNotes = ({ isOpen, onClose, sharingOptions, SaveSharingWith }) => {
  const onSubmit = (data) => {
    SaveSharingWith(data.sharingOptions);
    reset();
  };
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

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
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name="sharingOptions"
              control={control}
              rules={{ required: true }}
              render={({ field: { value, ...rest }, fieldState: { error } }) => (
                <>
                  <Grid container>
                    <Grid item xs={8} md={12}>
                      <RadioGroup row {...rest} value={String(value)} sx={{ padding: "0 16px" }}>
                        {sharingOptions &&
                          sharingOptions?.map((option) => (
                            <FormControlLabel
                              sx={{ width: "100%" }}
                              fullWidth
                              value={option.id}
                              control={<Radio />}
                              label={option.sharingWith}
                            />
                          ))}
                      </RadioGroup>
                      {error && <Box sx={ClientStyles().errorMessage}>This field is required.</Box>}
                    </Grid>
                  </Grid>
                </>
              )}
            />

            <br />
            <Button autoFocus sx={ClientStyles().notesSaveButton} type="submit">
              Save
            </Button>
          </form>
        </Paper>
      </Dialog>
    </>
  );
};
export default AddNotes;
