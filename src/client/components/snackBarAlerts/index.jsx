import React from "react";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { Snackbar, IconButton } from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import { closeSnackBar } from "@redux/slices/global";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

function SnackBarAlerts({ open, type, message }) {
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(closeSnackBar({ open: false, type, message }));
  };

  const action = (
    <IconButton size="small" aria-label="close" color="inherit" onClick={handleClose}>
      <CloseIcon fontSize="small" />
    </IconButton>
  );

  return (
    <Snackbar
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      open={open}
      onClose={handleClose}
      autoHideDuration={5000}
      action={action}
    >
      <Alert onClose={handleClose} severity={type} sx={{ width: "100%", fontSize: "14px" }}>
        {message}
      </Alert>
    </Snackbar>
  );
}

SnackBarAlerts.defultProps = {
  open: false,
  type: "success",
  message: ""
};

SnackBarAlerts.propTypes = {
  open: PropTypes.bool,
  type: PropTypes.string,
  message: PropTypes.string
};

export default SnackBarAlerts;
