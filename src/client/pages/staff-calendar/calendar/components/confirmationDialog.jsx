import React from "react";
import { Box,Button, Dialog, } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import warningIcon from "@assets/images/svg/exclaimation-icon.svg";
import { locales } from "@translations";
import CalendarStyles from "../calendarStyleConstants";

function ConfirmationDialog({openWarningDialog,handleClose,handleYesButton,language}) {
    return (
        <Dialog open={openWarningDialog} onClose={handleClose} sx={CalendarStyles().warningConfirmContainer}>
          <Box sx={CalendarStyles().textAlignEnd}>
            <CloseIcon onClick={handleClose} sx={CalendarStyles().closeIcon}></CloseIcon>
          </Box>
          <Box component="div" sx={CalendarStyles().confirmDialog}>
            <img src={warningIcon} />
            <Box component="div" sx={CalendarStyles().warningTitle}>
              {locales[language].ARE_YOU_SURE}
            </Box>

            <Box component="div" sx={CalendarStyles().warningTextViewDetails}>
              {locales[language].VIEWDETAILS_WARNING}
            </Box>
          </Box>
          <Box sx={{ textAlign: "center", marginTop: "32px" }}>
            <Button onClick={handleClose} sx={CalendarStyles().noButton}>
              {locales[language].NO}
            </Button>
            <Button onClick={() => handleYesButton()} sx={CalendarStyles().yesButton}>
              {locales[language].YES}
            </Button>
          </Box>
        </Dialog>
      );
}

export default ConfirmationDialog;