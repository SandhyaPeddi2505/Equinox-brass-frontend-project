import { Box, Button, Grid, RadioGroup, Typography } from "@mui/material";
import React, { useState } from "react";

import CardFile from "./cardFile";
import ClientStyles from "../../ClientStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import cookies from "browser-cookies";

function cardonFile(props) {
  const [isCardSelected, setCardSelected] = useState(null);
  const { cardOnFileData, enableEdit } = props;
  const paymentURL = process.env.PAYMENT_APP;
  const cookieOptions = {
    expires: new Date(Date.now() + 20 * 60 * 1000),
    domain: ".equinox.com"
  };

  const navigateToPaymentApp = () => {
    cookies.set("confirmationToken", "test", cookieOptions);
    window.open("https://trainer.equinox.com");
  };
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleChange = (event) => {
    if (event?.target?.value) setCardSelected(event.target.value);
    else setCardSelected(null);
  };
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px", marginBottom: "32px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].CARD_ON_FILE}</Typography>
      </Box>
      {!enableEdit && (
        <Grid container sx={{ marginTop: "32px" }}>
          {cardOnFileData &&
            cardOnFileData.length > 0 &&
            cardOnFileData.map((card, index) => (
              <Grid item lg={4} md={4} key={card.cardType}>
                <Box sx={ClientStyles().paymentCardBox}>
                  <CardFile card={card} />
                </Box>
              </Grid>
            ))}
        </Grid>
      )}
      {enableEdit && (
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <RadioGroup
            row
            onChange={handleChange}
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="female"
            name="radio-buttons-group"
            sx={{ display: "flex" }}
          >
            {cardOnFileData &&
              cardOnFileData.length > 0 &&
              cardOnFileData.map((card, index) => (
                <Box
                  key={card.cardType}
                  sx={{
                    display: "flex",
                    pr: 1,
                    pl: 1,
                    justifyContent: "space-between",
                    border: 1,
                    borderColor: "#EBEBED",
                    borderRadius: "4px",
                    marginRight: "16px",
                    minWidth: "300px"
                  }}
                >
                  <CardFile card={card} isEdit={enableEdit} />
                </Box>
              ))}
          </RadioGroup>
          <Button
            sx={{
              padding: "8px 28px",
              textTransform: "capitalize",
              color: "#EBEBED",
              border: 1,
              borderColor: "#EBEBED"
            }}
            onClick={navigateToPaymentApp}
          >
            {isCardSelected ? locales[language].UPDATE_CARD : locales[language].ADD_CARD}
          </Button>
        </Box>
      )}
    </>
  );
}

export default cardonFile;
