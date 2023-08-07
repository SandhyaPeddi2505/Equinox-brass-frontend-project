import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { locales } from "@translations";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useSelector } from "react-redux";
import CardFile from "@pages/client/components/profileComponent/cardFile";

function PaymentDetails({ clientCardsList, grandTotal }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <Paper disableElevation sx={AppointmentStyles().paymentCardPaper}>
      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
        <Typography sx={AppointmentStyles().paymentCardDescription}>
          {" "}
          {locales[language].PLEASE_SELECT_CARD} ${grandTotal}
        </Typography>
        {clientCardsList?.length
          ? clientCardsList.map((item) => {
              return (
                <Box sx={AppointmentStyles().paymentCardBox}>
                  <CardFile key={item.cardNumber} isEdit={true} card={item} />
                </Box>
              );
            })
          : ""}

        <Box sx={AppointmentStyles().addNewGiftCard}>{locales[language].ADD_NEW_CARD} </Box>
      </Box>
    </Paper>
  );
}

export default PaymentDetails;
