// import packages
import React, { lazy } from "react";
import { Box, Button } from "@mui/material";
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
          <Button
            disableElevation
            type="submit"
            variant={variant}
            color={color}
            onClick={onSave}
            disabled={disableSave}
            sx={CommonStyleConstants().confirmYesButton}
          >
            {btnTxt || "Save"}
          </Button>
        </>
      )}
    </Box>
  </Dialog>
);

export default ConfirmDialog;

ConfirmDialog.defaultProps = {
  open: false,
  onSave: () => {},
  onClose: () => {},
  titleAlign: "left" | "center",
  btnTxt: null,
  disableSave: false,
  variant: "contained",
  color: "primary",
  customFooter: null
};
