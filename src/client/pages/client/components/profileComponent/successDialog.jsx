import * as React from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Grid,
  Paper,
  TextField,
  Typography
} from "@mui/material";

import ClientStyles from "../../ClientStyleConstants";
import { locales } from "@translations";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";

export default function SampleDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const theme = useTheme();
  const { setShowModal, showModal, setEditOpen } = props;
  const handleDelete = () => {};

  const handleClose = () => {
    setShowModal(!showModal);
    setEditOpen();
  };

  return (
    <div>
      <Dialog
        open={props.open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        maxWidth="md"
        fullWidth
        sx={ClientStyles().clientUpdateDialog}
      >
        <DialogContent>
          <DialogContentText sx={ClientStyles().clientUpdateDialogContent}>
            <img src={successDialogIcon} height="144px" />
            <Typography sx={ClientStyles().profileSuccessDone}>{locales[language].DONE}!</Typography>

            <Typography sx={ClientStyles().profileSuccessMsg}>{locales[language].PROFILE_UPDATION}</Typography>

            <Button autoFocus onClick={handleClose} sx={ClientStyles().doneSuccessModuleButton}>
              {locales[language].DONE}
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </div>
  );
}
