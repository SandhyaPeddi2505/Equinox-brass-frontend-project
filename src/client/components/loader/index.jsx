import React from "react";
import PropTypes from "prop-types";
import { Backdrop, Box, CircularProgress } from "@mui/material";
import loaderIcon from "@assets/images/LoaderIcon.gif";

const BackDropLoader = ({ open }) => {
  return (
    <Backdrop
      sx={{
        color: (theme) => theme.palette.secondary.lightGrey,
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
      open={open}
    >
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
