import { Backdrop, Box, CircularProgress } from "@mui/material";

import PropTypes from "prop-types";
import React from "react";
import loaderIcon from "@assets/images/LoaderIcon.gif";

const BackDropLoader = ({ open }) => {
  return (
    <Backdrop
      sx={{
        color: (theme) => theme.palette.secondary.lightGrey,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        "&.MuiBackdrop-root": {
          opacity: "0.92 !important",
          transition: "opacity 225ms cubic-bezier(0.4, 0, 0.2, 1) 0ms !important",
          backgroundColor: "rgb(238, 236, 236) !important"
        }
      }}
      open={open}
    >
      <img src={loaderIcon} alt="loading..." style={{ width: "100px", height: "100px" }} />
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
