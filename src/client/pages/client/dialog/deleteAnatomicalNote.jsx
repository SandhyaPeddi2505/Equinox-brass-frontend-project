import {
  Box,
  Grid,
  Button,
  Dialog,
  DialogContentText,
  DialogTitle,
  Divider,
  Paper,
  Radio,
  RadioGroup,
  Typography,
  DialogContent,
  FormLabel,
  FormControlLabel
} from "@mui/material";

import React from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import exclaimationIcon from "@assets/images/svg/exclaimation-icon.svg";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";
import moment from "moment";
import CalendarStyles from "@pages/calendar/calendarStyleConstants";

const DeleteNote = ({ open, selectedList, closeDeleteDialog, onYesClick }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleDelete = (data) => {};
  return (
    <>
      <Dialog open={open} id="alert-dialog-description" sx={CalendarStyles().warningConfirmContainer}>
        <Box sx={CalendarStyles().textAlignEnd}>
          <Close onClick={closeDeleteDialog} sx={CalendarStyles().closeIcon} />
        </Box>
        <Box component="div" sx={CalendarStyles().confirmDialog}>
          <img src={exclaimationIcon} />
          <Box component="div" sx={CalendarStyles().warningTitle}>
            {locales[language].ARE_YOU_SURE}
          </Box>
          <Typography sx={ClientStyles().deleteAnatomicalNote}>{locales[language].DELETE_ANATOMICAL_NOTE}</Typography>
        </Box>
        <Box sx={{ textAlign: "center", marginTop: "32px" }}>
          <Button onClick={closeDeleteDialog} sx={CalendarStyles().noButton}>
            {locales[language].NO}
          </Button>
          <Button onClick={onYesClick} sx={CalendarStyles().yesButton}>
            {locales[language].YES}
          </Button>
        </Box>
      </Dialog>
    </>
  );
};

export default DeleteNote;
