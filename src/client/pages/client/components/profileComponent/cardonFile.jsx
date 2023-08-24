import { Box, Button, Grid, RadioGroup, Typography } from "@mui/material";
import { Cookies, withCookies } from "react-cookie";
import React, { useState } from "react";

import CardFile from "./cardFile";
import ClientStyles from "../../ClientStyleConstants";
import { instanceOf } from "prop-types";
import { locales } from "@translations";
import { useSelector } from "react-redux";

function cardonFile(props) {
  const [isCardSelected, setCardSelected] = useState(null);
  const propTypes = {
    cookies: instanceOf(Cookies).isRequired
  };
  const { cookies, cardOnFileData, enableEdit } = props;
  const paymentURL = process.env.PAYMENT_APP;
  const cookieOption = {
    path: "/",
    maxAge: 1200,
    domain: ".equinox.com",
    secure: process.env.environment !== "localhost"
  };
  const token =
    "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjNybVdaMVJndWlXbnpQVnptUjlJZyJ9.eyJodHRwczovL2VxdWlub3guY29tL3Byb3BlcnRpZXMiOnsiZW1haWwiOiI1NTUwMzFAZXF1aW5veC5jb20iLCJlcXVpbm94TWVtYmVySWQiOiIxMDAyNDA2OTYwIiwiZXF1aW5veFVzZXJJZCI6NTU1MDMxLCJlcXVpbm94VHJhY2tpbmdJZCI6IkNBN0FFODZFMzdDMzQ3MTE5NTFDNjM3N0M4NEY2NEMxIiwiY2xpZW50SWQiOiJ3ZWJzaXRlIiwiZXF1aW5veFBsdXNJZCI6IjljYjNmYzkzLTc0MDQtNDgzNy1hNTg0LWY1MTE0NGUxNWI4MSIsImJyYW5kcyI6eyJlcXVpbm94IjoiMTAwMjQwNjk2MCJ9LCJzdWJzY3JpcHRpb25BY3RpdmUiOnRydWUsInN1YnNjcmlwdGlvblR5cGUiOiJwcmltYXJ5Iiwic3Vic2NyaXB0aW9uU291cmNlIjoic3Vic2NyaXB0aW9uIiwiZXAiOiIyNTAwMSIsImV0IjpudWxsLCJlYSI6dHJ1ZSwiZWMiOiJ1cyJ9LCJpc3MiOiJodHRwczovL3N0YWdpbmcubG9naW4uZXF1aW5veHBsdXMuY29tLyIsInN1YiI6ImF1dGgwfDU1NTAzMSIsImF1ZCI6WyJodHRwczovL2FwaS5zdGFnaW5nLmNvcmUuZXF1aW5veHBsdXMuY29tLyIsImh0dHBzOi8vZXF1aW5veHBsdXMtc3RhZ2luZy51cy5hdXRoMC5jb20vdXNlcmluZm8iXSwiaWF0IjoxNjkyMzQ3NzMzLCJleHAiOjE2OTIzNTMxMzMsImF6cCI6IjYwTG1wVUpFeTdmdUg2ZlVkcXJkZDBrUFhlQ09DeklaIiwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCBvZmZsaW5lX2FjY2VzcyJ9.kDRI5041PTECxZOQ28eb8fZ6J6cUgmiaK58sc4KG_nbQKr3zMDt7jQeCQ1OBEWNumrAOxz9CHCkp8Bwz-PdhbZ7xogNBSPzwWJY1pTfX-8TPtvSIdUbOnUOB7muw2ADxOuVjZC8ySWs1LauyXKNslUJhlMkW-xGYQeUfVZEw0RPWQrZ4cXXwqPUthNwNDdnhh4RvDGsP-gH5GI1Gcl6yVQOfDH6RpgqAlOuYTQ5Efdgk4p2KXir3yBmot_XWeXHHBmCgRlWWBVLeliRrJ9afY2WMDKlK4TW3gTjqQRo4ZrO5fPTaXjoh5h4D1fT_UPuWZy5j7mCmma4PdJzBwcsEeQ";
  const navigateToPaymentApp = () => {
    const source = isCardSelected ? "updatecard" : "addcard";
    document.cookie = "cookieName=value; domain=.equinox.com; path=/;";
    cookies.set("EqxWeb.authOToken", token, JSON.stringify(cookieOption));
    cookies.set("referrer", JSON.stringify("/client/details/1342"), JSON.stringify(cookieOption));
    cookies.set("source", source, JSON.stringify(cookieOption));
    cookies.set("something", "testing", JSON.stringify(cookieOption));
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

export default withCookies(cardonFile);
