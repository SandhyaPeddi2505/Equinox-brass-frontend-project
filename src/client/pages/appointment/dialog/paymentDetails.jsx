import React from "react";
import { Box, Paper, RadioGroup, Typography } from "@mui/material";
import { locales } from "@translations";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useSelector } from "react-redux";
import CardFile from "@pages/client/components/profileComponent/cardFile";

function PaymentDetails({ clientCardsList, grandTotal, handleCardChange }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <Paper disableElevation sx={AppointmentStyles().paymentCardPaper}>
      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
        <Typography sx={AppointmentStyles().paymentCardDescription}>
          {" "}
          {locales[language].PLEASE_SELECT_CARD} ${grandTotal}
        </Typography>
        <RadioGroup
          onChange={handleCardChange}
          aria-labelledby="demo-radio-buttons-group-label"
          defaultValue="female"
          name="radio-buttons-group"
          sx={{ display: "flex" }}
        >
          {clientCardsList?.length
            ? clientCardsList.map((item) => {
                return (
                  <Box sx={AppointmentStyles().paymentCardBox}>
                    <CardFile key={item.cardNumber} isEdit={true} card={item} />
                  </Box>
                );
              })
            : ""}
        </RadioGroup>
        <Box sx={AppointmentStyles().addNewGiftCard}>{locales[language].ADD_NEW_CARD} </Box>
      </Box>
    </Paper>
  );
}

export default PaymentDetails;
