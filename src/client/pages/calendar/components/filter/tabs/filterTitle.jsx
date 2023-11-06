import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import FilterStyles from "../filterStyleConstant";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function FilterTitle({ handleClose, activeTab }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const getTitleAndDescription = (activeTab) => {
    console.log(activeTab);
    switch (activeTab) {
      case 1:
        return { title: locales[language].SEARCH_CUSTOMERS, discription: locales[language].SEARCH_CUSTOMERS_CAPTION };
      case 2:
        return { title: locales[language].DATE, discription: locales[language].DATE_CAPTION };
      case 4:
        return { title: locales[language].GENDER, discription: locales[language].GENDER_CAPTION };
      case 5:
        return { title: locales[language].PROVIDER, discription: locales[language].PROVIDER_CAPTION };
      case 3:
        return { title: locales[language].SERVICES, discription: locales[language].SERVICES_CAPTION };
    }
  };
  return (
    <Box sx={FilterStyles().boxContentChildStyle}>
      <Box sx={{ ...AppointmentStyles().titleCloseBoxAppointment, position: "relative" }}>
        <Box sx={{ marginRight: "30px" }}>
          <Typography sx={FilterStyles().profileTypography}> {getTitleAndDescription(activeTab)?.title}</Typography>
          <Typography variant="caption" sx={FilterStyles().profileDesc}>
            {getTitleAndDescription(activeTab)?.discription}
          </Typography>
        </Box>
        <IconButton
          aria-label="close"
          color="inherit"
          onClick={handleClose}
          sx={{
            ...FilterStyles().customerIconClose,
            position: "absolute",
            right: "5px",
            top: "0px",
            display: "flex",
            justifyContent: "flex-end"
          }}
        >
          <Close sx={AppointmentStyles().appointmentClose} />
        </IconButton>
      </Box>
    </Box>
  );
}

export default FilterTitle;
