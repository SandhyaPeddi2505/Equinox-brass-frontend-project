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
import successIcon from "@assets/images/svg/success-tick-icon.svg";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";
import moment from "moment";

const anatomicalAdded = ({ open, closeAddSuccessDialog, typeId, action }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <>
      <Dialog open={open} maxWidth="md" fullWidth sx={ClientStyles().deleteNoteSuccessDialog}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            <img src={successIcon} height="56" style={{ marginTop: "8px" }} />
            <Typography variant="h6" sx={ClientStyles().DeleteSuccesOkayNote}>
              {locales[language].SUCCESS}
            </Typography>
            <Typography sx={ClientStyles().DeleteSuccesNote}>
              {`Your anatomical note has been ${action} successfully!`}
            </Typography>
            <Button onClick={closeAddSuccessDialog} sx={ClientStyles().deleteOkayBtn}>
              {locales[language].OKAY}
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default anatomicalAdded;
