import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState, useRef } from "react";

import CardFile from "./cardFile";
import ClientStyles from "../../ClientStyleConstants";
import { locales } from "@translations";
import { useSelector, useDispatch } from "react-redux";
import { COUNTRY_NAMES, COOKIE, STATUS_CHECKS, DELAY } from "@config/app-config";
import { getCountryStateNameByIds, postAxiosCall, setCookie, clearCookie, getCookie } from "@utils/common";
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
  const [showRefreshButton, setShowRefreshButton] = useState(false);
  const delayTime = DELAY.CLIENT_ADD_CARD;
  const isAddCardUpdated = useRef(false);
  const cardsCount = clientCardsListData?.length;
  const timeLapsCount = useRef(0);
  const dispatch = useDispatch();
  const cookieOptions = {
    expires: new Date(Date.now() + 20 * 60 * 1000),
    domain: ".equinox.com",
    secure: true
  };

  const handleAddCard = async () => {
    clearCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
    const productToken = await getAddCardTokenDetails();
    setCookie(COOKIE.CLIENT_ADD_CARD.SOURCE.KEY, COOKIE.CLIENT_ADD_CARD.SOURCE.VALUE, cookieOptions);
    setCookie(COOKIE.CLIENT_ADD_CARD.PRODUCT_TOKEN.KEY, productToken.data.result, cookieOptions);
    setCookie(COOKIE.CLIENT_ADD_CARD.REFERRER.KEY, COOKIE.CLIENT_ADD_CARD.REFERRER.VALUE, cookieOptions);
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
    timeLapsCount.current = 0;
    setIsLoading(true);
    const intervalId = setInterval(() => {
      checkAddCardConfirmCookie(intervalId);
    }, 2000); // Interval is set to 2000 milliseconds (2 second)

    setTimeout(() => {
      stopInterval(intervalId);
      if (isAddCardUpdated.current) {
        setShowRefreshIcon(true);
      } else {
        setShowRefreshIcon(false);
      }
      if (!getCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY)) {
        setIsLoading(false);
      }
    }, delayTime);
  };
  const handleRefereshButton = () => {
    setIsLoading(true);
    updateClientCardsList();
  };

  const checkIsClientUpdated = () => {
    clearCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
    const clientUpdateInterval = setInterval(() => {
      updateClientCardsList(clientUpdateInterval);
      if (timeLapsCount.current === 2) {
        stopInterval(clientUpdateInterval);
        showRetryMessage();
      }
    }, 4000);
  };

  const showRetryMessage = () => {
    clearCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
    setIsLoading(false);
    setShowRefreshButton(true);
    dispatch(
      showSnackBar({
        open: true,
        message: locales[language].ADD_CARD_FAILED_MSG,
        type: STATUS_CHECKS.WARNING
      })
    );
  };

  const checkAddCardConfirmCookie = (intervalId) => {
    if (getCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY)) {
      if (getCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY).toLowerCase() === STATUS_CHECKS.SUCCESS) {
        stopInterval(intervalId);
        setIsLoading(true);
        isAddCardUpdated.current = false;
        setShowRefreshIcon(false);
        checkIsClientUpdated();
      } else {
        setShowRefreshIcon(false);
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: getCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY),
            type: STATUS_CHECKS.ERROR
          })
        );
        isAddCardUpdated.current = false;
        clearCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
        stopInterval(intervalId);
      }
    } else {
      isAddCardUpdated.current = true;
    }
  };

  const updateClientCardsList = (clientUpdateInterval) => {
    dispatch(getClientDetails(detailsData?.externalId))
      .unwrap()
      .then((resp) => {
        setShowRefreshIcon(false);
        if (!showRefreshButton) {
          if (resp?.data?.cardOnFile?.length <= cardsCount) {
            timeLapsCount.current = timeLapsCount.current + 1;
          } else {
            stopInterval(clientUpdateInterval);
            setIsLoading(false);
          }
          setClientCardsListData(resp?.data?.cardOnFile);
        } else {
          if (resp?.data?.cardOnFile?.length > cardsCount) {
            setShowRefreshButton(false);
            dispatch(
              showSnackBar({
                open: true,
                message: locales[language].ADD_CARD_SUCCESS_MSG,
                type: STATUS_CHECKS.SUCCESS
              })
            );
          }
          setClientCardsListData(resp?.data?.cardOnFile);
          setIsLoading(false);
        }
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

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "27px", marginBottom: "32px" }}>
        <Typography sx={ClientStyles().cardOnFileText}>{locales[language].CARD_ON_FILE}</Typography>
        <Box
          sx={{
            float: "right",
            display: "flex"
          }}
        >
          <span style={{ alignSelf: "center" }}>
            {showRefreshIcon && (
              <span>
                <RefreshIcon onClick={handleReferesh} />
              </span>
            )}
          </span>
          {showRefreshButton && (
            <Box
              disabled={!showRefreshIcon}
              onClick={() => {
                handleRefereshButton();
              }}
              sx={{
                padding: "8px 28px",
                float: "right",
                textTransform: "capitalize",
                color: "#84858F",
                border: 1,
                borderColor: "#EBEBED",
                display: "flex"
              }}
            >
              <RefreshIcon style={{ alignSelf: "center", fontSize: "20px" }} />
              {locales[language].REFRESH}{" "}
            </Box>
          )}

          <Button
            sx={{
              padding: "8px 28px",
              float: "right",
              textTransform: "capitalize",
              color: "#84858F",
              border: 1,
              borderColor: "#EBEBED"
            }}
            onClick={handleAddCard}
          >
            {isCardSelected ? locales[language].UPDATE_CARD : locales[language].ADD_CARD}
          </Button>
        </Box>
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
        <>
          <Grid container sx={{ marginTop: "32px" }}>
            {clientCardsListData &&
              clientCardsListData.length > 0 &&
              clientCardsListData.map((card, index) => (
                <Grid item lg={4} md={4} mt={2} key={card.cardType}>
                  <Box sx={ClientStyles().paymentCardBox}>
                    <CardFile card={card} isEdit={false} />
                  </Box>
                </Grid>
              ))}
          </Grid>
        </>
      )}
    </>
  );
}

export default CardonFile;
