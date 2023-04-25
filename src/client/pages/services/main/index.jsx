import React, { lazy } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Typography,
} from "@mui/material";
import ServicesList from "./ServicesList";
import ServiceMeta from "./ServiceMeta";

const Services = (props) => {
  return (
    <>
      <Box sx={{ display: "flex", height: "650px" }}>
        <ServicesList></ServicesList>
        <ServiceMeta></ServiceMeta>
      </Box>
      {/* <AddServiceDialog isOpen={isOpen} /> */}
    </>
  );
};

export default Services;
