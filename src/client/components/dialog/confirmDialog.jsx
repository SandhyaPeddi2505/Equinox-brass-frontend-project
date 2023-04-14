// import packages
import React, { lazy } from "react";
import { Box, Button } from "@mui/material";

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
  disableSave,
  variant,
  color,
  customFooter,
  ...rest
}) => (
  <Dialog open={open} title={title} titleAlign={titleAlign} onClose={onClose} {...rest}>
    {children}
    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
      {customFooter ? (
        customFooter()
      ) : (
        <Button type="submit" variant={variant} color={color} onClick={onSave} disabled={disableSave}>
          {btnTxt || "Save"}
        </Button>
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
