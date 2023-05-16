import React, { useEffect, useState } from "react";
import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Grid, Box, Button, TextField, Typography, IconButton, InputAdornment } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { useDispatch, useSelector } from "react-redux";
import MenuItem from "@mui/material/MenuItem";
import moment from "moment";
import { locales } from "@translations";

import ClientStyles from "../ClientStyleConstants";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import React from "react";
import visaIcon from "@assets/images/svg/visa.svg";

export default function profile() {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const detailsData = useSelector((state) => state.clientDetails.data);
  const [enableEdit, setEnableEdit] = useState(false);
  useEffect(() => {
    if (Object.keys(detailsData).length === 0) {
      dispatch(getClientDetails());
    }
  }, []);
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({});
  const onSubmit = (data) => {};
  const onError = (data) => {};
  const setEditOpen = () => {
    setEnableEdit(!enableEdit);
  };
  const personalDetails = detailsData.personalDetails;
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
        <IconButton color="secondary" aria-label="edit">
          <EditOutlinedIcon />
        </IconButton>
      </Box>
    </>
  );
}
