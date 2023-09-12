import React, { lazy } from "react";
import { Box, Button, CircularProgress } from "@mui/material";
import CommonStyleConstants from "../CommonStyleConstants";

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
  showStandard,
  showSave,
  isLoading,
  ...rest
}) => {
  const buttonStyles = CommonStyleConstants().getButtonStyles(buttonAlign);

  const renderSaveButton = () => {
    if (isLoading) {
      return (
        <Button
          disableElevation
          type="submit"
          variant={variant}
          color={color}
          disabled={disableSave}
          sx={CommonStyleConstants().confirmYesButton}
        >
          <>
            <CircularProgress color="inherit" size={16} />
          </>
        </Button>
      );
    } else {
      return (
        <Button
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
      );
    }
  };

  return (
    <Dialog
      open={open}
      title={title}
      titleAlign={titleAlign}
      onClose={onClose}
      {...rest}
      sx={CommonStyleConstants().confirmDialogRadius}
    >
      {children}
      <Box sx={buttonStyles}>
        {customFooter ? (
          customFooter()
        ) : (
          <>
            {showCancel && (
              <>
                <Button autoFocus onClick={onClose} sx={CommonStyleConstants().confirmNoButton}>
                  {btnCancelTxt || "Cancel"}
                </Button>
                {renderSaveButton()}
              </>
            )}

            {showSave && <>{renderSaveButton()}</>}

            {showStandard && (
              <Box sx={CommonStyleConstants().showStandardButtonBox}>
                <Button autoFocus onClick={onClose} sx={CommonStyleConstants().standardNoButton}>
                  {btnCancelTxt || "No"}
                </Button>
                <Button autoFocus onClick={onSave} sx={CommonStyleConstants().standardYesButton}>
                  {btnTxt || "Yes"}{" "}
                </Button>
              </Box>
            )}
          </>
        )}
      </Box>
    </Dialog>
  );
};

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

export default ConfirmDialog;
