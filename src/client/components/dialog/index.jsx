// import packages
import React from "react";
import cx from "classnames";
import {
  Dialog as DialogPopup,
  DialogContent,
  DialogActions,
  Slide,
  DialogTitle,
  Button,
  IconButton,
  Box,
  CircularProgress
} from "@mui/material";
import { CloseRounded, ChevronLeftRounded } from "@mui/icons-material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ModalActions = ({ actions, sx }) => (
  <DialogActions sx={sx}>
    {actions.map(
      ({ loading, disabled, text, variant = "contained", type = "submit", onClick = () => {}, ...rest }, idx) => (
        <Button
          key={idx}
          variant={variant}
          type={type}
          onClick={onClick}
          {...rest}
          sx={{ pointerEvents: disabled || loading ? "none" : "inherit", ml: 2 }}
        >
          {loading ? <CircularProgress color="inherit" size={16} /> : text}
        </Button>
      )
    )}
  </DialogActions>
);

ModalActions.defaultProps = {
  sx: {}
};

const Dialog = (props) => {
  const {
    onClose,
    children,
    actions,
    className,
    paperClass,
    maxWidth,
    showCloseIcon,
    title,
    titleAlign,
    disableBackdropClick,
    disableEscapeKeyDown,
    showLoader,
    ...restProps
  } = props;

  const dialogProps = {
    ...restProps,
    maxWidth,
    className: cx("dialog-modal"),
    classes: {
      paper: cx("dialog-paper", paperClass, maxWidth)
    },
    BackdropProps: {
      classes: {
        root: "dialog-backdrop"
      }
    }
  };

  const handleClose = (event, reason) => {
    if (disableBackdropClick && reason === "backdropClick") {
      return false;
    }
    if (disableEscapeKeyDown && reason === "escapeKeyDown") {
      return false;
    }
    if (typeof onClose === "function") {
      onClose();
    }
  };

  return (
    <DialogPopup TransitionComponent={Transition} onClose={handleClose} {...dialogProps} disableEnforceFocus>
      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
        {showCloseIcon && !!dialogProps.fullScreen && (
          <IconButton
            disabled={showLoader}
            aria-label="back"
            onClick={onClose}
            sx={{
              ml: 2
            }}
          >
            <ChevronLeftRounded />
          </IconButton>
        )}
        {title && <DialogTitle sx={{ flexGrow: 1 }}>{title}</DialogTitle>}
        {!!dialogProps.fullScreen && actions.length > 0 && (
          <ModalActions actions={actions} sx={{ mr: 2, ml: "auto" }} />
        )}
      </Box>
      {showCloseIcon && !dialogProps.fullScreen && (
        <IconButton
          disabled={showLoader}
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: (theme) => theme.spacing(1),
            top: (theme) => theme.spacing(1.5)
          }}
        >
          <CloseRounded />
        </IconButton>
      )}
      <DialogContent dividers={!!dialogProps.fullScreen}>{children}</DialogContent>
      {!dialogProps.fullScreen && actions.length > 0 && <ModalActions actions={actions} sx={{ p: 2, pt: 0 }} />}
    </DialogPopup>
  );
};

Dialog.defaultProps = {
  showLoader: false,
  disableBackdropClick: false,
  disableEscapeKeyDown: false,
  scroll: "paper",
  fullWidth: false,
  fullScreen: false,
  maxWidth: "sm", // 'xs', 'md', 'lg', 'xl'
  paperClass: "",
  open: false,
  onClose: () => {},
  className: "",
  actions: [],
  showCloseIcon: true,
  titleAlign: "left"
};

export default Dialog;
