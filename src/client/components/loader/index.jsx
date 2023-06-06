import React from "react";
import PropTypes from "prop-types";
import { Backdrop, Box, CircularProgress } from "@mui/material";
import loaderIcon from "@assets/images/LoaderIcon.gif";
const BackDropLoader = ({ open }) => {
  console.log("inside");
  return (
    <Backdrop
      sx={{ color: (theme) => theme.palette.secondary.main, zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={open}
    >
      {/* <CircularProgress sx={{ color: (theme) => theme.palette.secondary.main }} /> */}
      <img src={loaderIcon} alt="loading..." style={{ width: "200px", height: "200px" }} />
    </Backdrop>
  );
};

BackDropLoader.defaultProps = {
  open: false
};

BackDropLoader.prototype = {
  open: PropTypes.bool
};

export default BackDropLoader;
