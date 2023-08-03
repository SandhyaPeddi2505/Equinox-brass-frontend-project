import React, { useState } from "react";
import { Grid, Box, Button, Typography, Radio, RadioGroup, FormControlLabel } from "@mui/material";
import ClientStyles from "../../ClientStyleConstants";
import { instanceOf } from "prop-types";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { CARD_TYPES } from "@config/app-config";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import { withCookies, Cookies } from "react-cookie";
import visaIcon from "@assets/images/svg/visa.svg";
import amexIcon from "@assets/images/svg/AmericanExpress.svg";
import masterIcon from "@assets/images/svg/Mastercard.svg";
import discoverIcon from "@assets/images/svg/Discover.svg";

const cardIcon = (type) => {
  const cardType = type?.toUpperCase();

  switch (cardType) {
    case CARD_TYPES.VISA?.toUpperCase():
      return visaIcon;
    case CARD_TYPES.MASTER?.toUpperCase():
      return masterIcon;
    case CARD_TYPES.DISCOVER?.toUpperCase():
      return discoverIcon ;
    case CARD_TYPES.AMEX?.toUpperCase():
      return amexIcon;
  }
};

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
    domain: process.env.environment === "localhost" ? "localhost" : ".equinox.com",
    secure: process.env.environment !== "localhost"
  };
  const token =
    "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImVnM192QVRONEZ1LUVBbTJQTU9GRiJ9.eyJodHRwczovL2VxdWlub3guY29tL3Byb3BlcnRpZXMiOnsiZW1haWwiOiI1NTUwMjhAZXF1aW5veC5jb20iLCJlcXVpbm94TWVtYmVySWQiOiIxMDAyNDA2OTUxIiwiZXF1aW5veFVzZXJJZCI6NTU1MDI4LCJlcXVpbm94VHJhY2tpbmdJZCI6IjE2MTlDODQ4NjQwOTRGRjk4NUZDMDA1N0QzNDA4MzlCIiwiY2xpZW50SWQiOiJ3ZWJzaXRlIiwiZXF1aW5veFBsdXNJZCI6ImI4NDBkYmNhLWNjZTktNGQ4Ny04OTgzLTdiYWJiMDQ2YzlkYSIsImJyYW5kcyI6eyJlcXVpbm94IjoiMTAwMjQwNjk1MSJ9LCJzdWJzY3JpcHRpb25BY3RpdmUiOnRydWUsInN1YnNjcmlwdGlvblR5cGUiOiJwcmltYXJ5Iiwic3Vic2NyaXB0aW9uU291cmNlIjoic3Vic2NyaXB0aW9uIiwiZXAiOiIyNTAwMSIsImV0IjpudWxsLCJlYSI6dHJ1ZSwiZWMiOiJ1cyJ9LCJpc3MiOiJodHRwczovL2RldmVsb3AubG9naW4uZXF1aW5veHBsdXMuY29tLyIsInN1YiI6ImF1dGgwfDU1NTAyOCIsImF1ZCI6WyJodHRwczovL2FwaS5kZXZlbG9wLmNvcmUuZXF1aW5veHBsdXMuY29tLyIsImh0dHBzOi8vZXF1aW5veHBsdXMtZGV2ZWxvcC51cy5hdXRoMC5jb20vdXNlcmluZm8iXSwiaWF0IjoxNjg0MjIwOTExLCJleHAiOjE2ODQyMjE4MTEsImF6cCI6InA2bXdReEdlY3BtOERtR0dIVXJsd1hnTnY3MjdCVlVuIiwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCBvZmZsaW5lX2FjY2VzcyJ9.bW0qbchJj_CXkZSvcBK_g2RveavpoqMqw7H80qlvxvr7ikHI0fSvKFGGMKxWyUJENmMBVST8Q3GHeVWuWv6Z1pjn3iJB2Fj3AKH_K9JX8bFpVKnT2PPkh6NZCyMbYPVHCZaPyfO_WZEHF7toWquvUsXedy_J6uEvMa5U63YCo-qGgSTVIT4lse3FMzrTl66KpR07uOXt5xdnUZEYcxqX1DcCU8wS1AChH3Cvmv9bHpEshIStYmeMUrr193cyqDnPWJBGpNcFiAudgsRFcUgUfvcD7EeCjg8wzrvBQoaJZrwhEKMk_BnNToZUJgH25JWR71C3O2t4mP6lJEH3aNlThA";
  const navigateToPaymentApp = () => {
    const source = isCardSelected ? "updatecard" : "addcard";
    const url = isCardSelected ? `${paymentURL}/card/edit` : `${paymentURL}/card/new`;
    cookies.set("EqxWeb.authOToken", token, cookieOption);
    cookies.set("referrer", JSON.stringify("/client/details/1342"), cookieOption);
    cookies.set("source", source, cookieOption);
    if (cookies.get("EqxWeb.authOToken") && cookies.get("referrer") && cookies.get("source"))
      window.location.href = url;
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
              <Grid item lg={4} md={4}>
                <Box
                  sx={{
                    display: "flex",
                    pr: 1,
                    pl: 1,
                    justifyContent: "space-between",
                    border: 1,
                    borderColor: "#EBEBED",
                    borderRadius: "4px",
                    mr: 2
                  }}
                >
                  <Box>
                    <Typography
                      sx={{paddingTop:"4px", fontSize: "12px", fontWeight: "400", color: (theme) => theme.palette.header.groupText }}
                      gutterBottom
                    >
                      {card.cardType}
                    </Typography>
                    <Typography
                      sx={{ fontSize: "12px", fontWeight: "500", color: (theme) => theme.palette.secondary.grey }}
                      gutterBottom
                    >
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ mr: 2, color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ mr: 2, color: (theme) => theme.palette.secondary.main }}
                      />
                      <></>{" "}
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ mr: 2, color: (theme) => theme.palette.secondary.main }}
                      />
                       {card.cardNumber?.slice(-4)}
                    </Typography>               
                  </Box>{
                    cardIcon(card.cardType)?<img src={cardIcon(card.cardType)} />:<Box sx={{marginTop:"12px"}}><CreditCardOutlinedIcon/></Box>
                  }                  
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
                  <FormControlLabel sx={{"&.MuiFormControlLabel-root":{marginLeft:"0px",marginRight:"0px"} }} value={card?.cardNumber} control={<Radio />} />
                  <Box>
                    <Typography
                      sx={{paddingTop:"4px", fontSize: "12px", fontWeight: "400", color: (theme) => theme.palette.header.groupText }}
                      gutterBottom
                    >
                      {card.cardType}
                    </Typography>
                    <Typography
                      sx={{ fontSize: "12px", fontWeight: "500", color: (theme) => theme.palette.secondary.grey }}
                      gutterBottom
                    >
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="43px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ mr: 1, color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ mr: 1, color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ color: (theme) => theme.palette.secondary.main }}
                      />
                      <FiberManualRecordRoundedIcon
                        fontSize="3px"
                        sx={{ mr: 1, color: (theme) => theme.palette.secondary.main }}
                      />
                      {card.cardNumber?.slice(-4)}
                    </Typography>                
                  </Box>
                  {
                    cardIcon(card.cardType)?<img src={cardIcon(card.cardType)} />:<Box sx={{marginTop:"12px"}}><CreditCardOutlinedIcon/></Box>
                  }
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
