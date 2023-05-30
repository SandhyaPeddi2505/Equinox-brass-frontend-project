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
  btnCancleTxt,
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
        <>
          <Button
            autoFocus
            onClick={onClose}
            sx={{
              borderColor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.main,
              border: 1,
              marginRight: "8px",
              textTransform: "capitalize"
            }}
          >
            {btnCancleTxt || "Cancel"}
          </Button>
          <Button
            disableElevation
            type="submit"
            variant={variant}
            color={color}
            onClick={onSave}
            disabled={disableSave}
            sx={{
              bgcolor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.contrastText,
              "&:hover": {
                bgcolor: (theme) => theme.palette.button.main
              },
              padding: "8px 16px",
              textTransform: "capitalize"
            }}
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
