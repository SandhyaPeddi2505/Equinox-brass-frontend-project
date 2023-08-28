import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState, useRef } from "react";

import CardFile from "./cardFile";
import ClientStyles from "../../ClientStyleConstants";
import { locales } from "@translations";
import { useSelector, useDispatch } from "react-redux";
import cookies from "browser-cookies";
import { COUNTRY_NAMES, COOKIE, STATUS_CHECKS } from "@config/app-config";
import { getCountryStateNameByIds, postAxiosCall } from "@utils/common";
import Backdrop from "@components/loader";
import { showSnackBar } from "@redux/slices/global";
import { getClientDetails } from "@redux/slices/client/details.slice";
import RefreshIcon from "@mui/icons-material/Refresh";

function CardonFile(props) {
  const [isCardSelected, setCardSelected] = useState(null);
  const { cardOnFileData, enableEdit, detailsData } = props;
  const redirectURL = process.env.PAYMENT_APP_HOST;
  const [isLoading, setIsLoading] = useState(false);
  const [clientCardsListData, setClientCardsListData] = useState(cardOnFileData);
  const [showRefreshIcon, setShowRefreshIcon] = useState(false);
  const delayTime = 3 * 60 * 1000;
  const isAddCardUpdated = useRef(false);

  const dispatch = useDispatch();
  const cookieOptions = {
    expires: new Date(Date.now() + 20 * 60 * 1000),
    domain: ".equinox.com",
    secure: true
  };

  const handleAddCard = async () => {
    cookies.erase(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
    const productToken = await getAddCardTokenDetails();
    cookies.set(COOKIE.CLIENT_ADD_CARD.SOURCE.KEY, COOKIE.CLIENT_ADD_CARD.SOURCE.VALUE, cookieOptions);
    cookies.set(COOKIE.CLIENT_ADD_CARD.PRODUCT_TOKEN.KEY, productToken.data.result, cookieOptions);
    cookies.set(COOKIE.CLIENT_ADD_CARD.REFERRER.KEY, COOKIE.CLIENT_ADD_CARD.REFERRER.VALUE, cookieOptions);

    window.open(redirectURL);
    handleReferesh();
  };

  const getAddCardTokenDetails = () => {
    const { country, state } = getCountryStateNameByIds(detailsData?.countryId, detailsData?.stateId);
    const payload = {
      memberId: detailsData?.externalId,
      name: detailsData?.name,
      country: country || COUNTRY_NAMES.US,
      city: detailsData?.city,
      state,
      postalCode: "",
      email: detailsData?.email
    };
    return postAxiosCall(payload);
  };

  const handleReferesh = () => {
    setIsLoading(true);
    const intervalId = setInterval(() => {
      checkAddCardConfirmCookie(intervalId);
    }, 2000); // Interval is set to 2000 milliseconds (1 second)

    setTimeout(() => {
      stopInterval(intervalId);
      // setShowRefreshIcon(true);
      if (isAddCardUpdated.current) {
        setShowRefreshIcon(true);
      } else {
        setShowRefreshIcon(false);
      }
      setIsLoading(false);
    }, delayTime);
  };


  const checkAddCardConfirmCookie = (intervalId) => {
    if (cookies.get(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY)) {
      if (cookies.get(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY).toLocaleLowerCase() === STATUS_CHECKS.SUCCESS) {
        cookies.erase(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
        stopInterval(intervalId);
        isAddCardUpdated.current = false;
        setTimeout(() => {
          updateClientCardsList();
          setIsLoading(false);
        }, 5000);
      } else {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: cookies.get(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY),
            type: STATUS_CHECKS.ERROR
          })
        );
        isAddCardUpdated.current = false;
        cookies.erase(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
        stopInterval(intervalId);
      }
    } else {
      isAddCardUpdated.current = true;
    }
  };

  const updateClientCardsList = () => {
    dispatch(getClientDetails(detailsData?.externalId))
      .unwrap()
      .then((resp) => {
        setShowRefreshIcon(false);
        setClientCardsListData(resp?.data?.cardOnFile);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: STATUS_CHECKS.ERROR
          })
        );
      });
  };

  const stopInterval = (intervalId) => {
    clearInterval(intervalId);
  };

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const handleChange = (event) => {
    if (event?.target?.value) setCardSelected(event.target.value);
    else setCardSelected(null);
  };
  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px", marginBottom: "32px" }}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].CARD_ON_FILE}</Typography>
      </Box>
      {!enableEdit && (
        <Grid container sx={{ marginTop: "32px" }}>
          {clientCardsListData &&
            clientCardsListData.length > 0 &&
            clientCardsListData.map((card, index) => (
              <Grid item lg={4} md={4} key={card.cardType}>
                <Box sx={ClientStyles().paymentCardBox}>
                  <CardFile card={card} isEdit={false} />
                </Box>
              </Grid>
            ))}
        </Grid>
      )}
      {enableEdit && (
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          {clientCardsListData &&
            clientCardsListData.length > 0 &&
            clientCardsListData.map((card, index) => (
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
                <CardFile card={card} isEdit={false} />
              </Box>
            ))}

          <Button
            sx={{
              padding: "8px 28px",
              textTransform: "capitalize",
              color: "#EBEBED",
              border: 1,
              borderColor: "#EBEBED"
            }}
            onClick={handleAddCard}
          >
            {isCardSelected ? locales[language].UPDATE_CARD : locales[language].ADD_CARD}
          </Button>

          {showRefreshIcon && (
            <Box>
              <RefreshIcon onClick={handleReferesh} />
            </Box>
          )}
        </Box>
      )}
    </>
  );
}

export default CardonFile;
