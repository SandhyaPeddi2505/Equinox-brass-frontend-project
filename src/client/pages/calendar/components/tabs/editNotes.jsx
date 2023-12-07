import React, { useState } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import Notes from "@pages/appointment/components/notes";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import { Close } from "@mui/icons-material";
import { updateAppointmentNotes } from "@redux/slices/notesSlice";
import { showSnackBar } from "@redux/slices/global";
import { encryptData } from "@utils/common";
import Backdrop from "@components/loader";

function EditAppointmentNotes({
  appointmentId,
  defaultNotes,
  isOpen,
  handleClose,
  fetchEventDetails,
  isAdd,
  updatedBy
}) {
  const [notes, setNotes] = useState(defaultNotes);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const currentUserName = updatedBy;

  const updateNotes = () => {
    setIsLoading(true);
    dispatch(updateAppointmentNotes({ note: encryptData(notes), updatedBy: createdBy, eventInstanceId: appointmentId }))
      .unwrap()
      .then(() => {
        setIsLoading(false);
        fetchEventDetails();
        handleClose();
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  return (
    <Dialog fullWidth maxWidth="xs" open={isOpen} onClose={handleClose}>
      {isLoading ? (
        <Backdrop open={isLoading} />
      ) : (
        <>
          <Box sx={DialogStyles().appointmentDialogWrapper}>
            <DialogTitle>
              <Typography>{isAdd ? locales[language].ADD_NOTES : locales[language].EDIT_NOTES}</Typography>
            </DialogTitle>
            <Close sx={DialogStyles().appointmentCloseBtn} onClick={handleClose}></Close>
          </Box>
          <DialogContent>
            {!isAdd && (
              <Typography mb={2}>
                {locales[language].UPDATED_BY} - {currentUserName}
              </Typography>
            )}
            <Notes notesValue={notes} onChange={(e) => setNotes(e.target.value)} defaultNotes={defaultNotes} />
          </DialogContent>
          <DialogActions sx={{ justifyContent: "center", alignItems: "center", marginBottom: "10px" }}>
            <Button sx={DialogStyles().proceedButtons} onClick={() => updateNotes()}>
              {locales[language].UPDATE}
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}

export default EditAppointmentNotes;
