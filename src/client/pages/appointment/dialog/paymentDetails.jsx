import React from "react";
import { Box, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { locales } from "@translations";
import AppointmentStyles from "../AppointmentStyleConstants";
import VisaIcon from "@assets/images/svg/visa.svg";
import { useSelector } from "react-redux";

function PaymentDetails({ grandTotal }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <Paper disableElevation sx={AppointmentStyles().paymentCardPaper}>
      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
        <Typography sx={AppointmentStyles().paymentCardDescription}>
          {" "}
          {locales[language].PLEASE_SELECT_CARD} ${grandTotal}
        </Typography>
        <Box sx={{ marginBottom: "24px", marginTop: "24px" }}>
          <TextField
            disableUnderline
            size="small"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <img src={VisaIcon} />
                </InputAdornment>
              )
            }}
          />
        </Box>

        <Box sx={{ marginBottom: "24px" }}>
          <TextField
            disableUnderline
            size="small"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <img src={VisaIcon} />
                </InputAdornment>
              )
            }}
          />
        </Box>
        <Box sx={{ marginBottom: "24px" }}>
          <TextField
            disableUnderline
            size="small"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <img src={VisaIcon} />
                </InputAdornment>
              )
            }}
          />
        </Box>

        <Box sx={AppointmentStyles().addNewGiftCard}>{locales[language].ADD_NEW_CARD} </Box>
        <Box sx={AppointmentStyles().addNewGiftCard}>{locales[language].ADD_GIFT_CARD}</Box>
      </Box>
    </Paper>
  );
}

export default PaymentDetails;
