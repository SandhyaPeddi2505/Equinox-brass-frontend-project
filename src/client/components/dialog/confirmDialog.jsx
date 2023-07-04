// import packages
import React, { lazy } from "react";
import { Box, Button, CircularProgress } from "@mui/material";
import CommonStyleConstants from "../CommonStyleConstants";

// import componets
const Dialog = lazy(() => import("."));

const ConfirmDialog = ({
  open,
  onClose,
  children,
  title,
  titleAlign,
  onSave,
  btnTxt,
  btnCancelTxt,
  disableSave,
  variant,
  color,
  customFooter,
  showCancel,
  buttonAlign,
  isLoading,
  ...rest
}) => (
  <Dialog open={open} title={title} titleAlign={titleAlign} onClose={onClose} {...rest}>
    {children}
    <Box sx={{ display: "flex", justifyContent: buttonAlign === "center" ? "center" : "flex-end", mt: 4 }}>
      {customFooter ? (
        customFooter()
      ) : (
        <>
          {!showCancel ? <></> : <Button autoFocus onClick={onClose} sx={CommonStyleConstants().confirmNoButton}>
            {btnCancelTxt || "Cancel"}
          </Button>}
         {isLoading ?
       
          <Button
            disableElevation
            type="submit"
            variant={variant}
            color={color}
            disabled={disableSave}
            sx={CommonStyleConstants().confirmYesButton}
          >
            <><Box>{btnTxt}</Box>  <CircularProgress color="inherit" size={16} /></>
          </Button>: <Button
            disableElevation
            type="submit"
            variant={variant}
            color={color}
            onClick={onSave}
            disabled={disableSave}
            sx={CommonStyleConstants().confirmYesButton}
          >
            <Box>{btnTxt || "Save"}</Box> 
          </Button>
         }
        </>
      )}
    </Box>
  </Dialog>
);

export default ConfirmDialog;

ConfirmDialog.defaultProps = {
  open: false,
  onSave: () => { },
  onClose: () => { },
  titleAlign: "left" | "center",
  btnTxt: null,
  disableSave: false,
  variant: "contained",
  color: "primary",
  customFooter: null
};
