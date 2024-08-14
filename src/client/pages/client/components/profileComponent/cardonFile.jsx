import { Box, Button, Grid, Typography } from "@mui/material";
import { COOKIE, COUNTRY_NAMES, DELAY, STATUS_CHECKS } from "@config/app-config";
import React, { useRef, useState } from "react";
import { clearCookie, getCookie, getCountryStateNameByIds, postAxiosCall, setCookie } from "@utils/common";
import { useDispatch, useSelector } from "react-redux";

import Backdrop from "@components/loader";
import CardFile from "./cardFile";
import ClientStyles from "../../ClientStyleConstants";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";

function CardonFile(props) {
  const [isCardSelected, setCardSelected] = useState(null);
  const { cardOnFileData, enableEdit, detailsData } = props;
  const redirectURL = process.env.PAYMENT_APP_HOST;
  const [isLoading, setIsLoading] = useState(false);
  const [clientCardsListData, setClientCardsListData] = useState(cardOnFileData);
  const [showRefreshButton, setShowRefreshButton] = useState(false);
  const delayTime = DELAY.CLIENT_ADD_CARD;
  const isAddCardUpdated = useRef(false);
  const cardsCount = clientCardsListData?.length || 0;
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
    setCookie(
      COOKIE.PAYMENT_ADD_CARD.USERINFO.KEY,
      JSON.stringify({
        country: detailsData?.countryCode?.toUpperCase(),
        homeFacilityId: detailsData?.clientHomeExternalFaicilityId
      }),
      cookieOptions
    );
    window.open(redirectURL);
    handleReferesh();
  };

  const getAddCardTokenDetails = () => {
    const payload = {
      memberId: detailsData?.externalId,
      name: detailsData?.name,
      country: detailsData?.countryCode?.toUpperCase() || COUNTRY_NAMES.US,
      city: detailsData?.city,
      postalCode: detailsData?.zip || "",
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
        setShowRefreshButton(true);
      } else {
        setShowRefreshButton(false);
      }
      if (!getCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY)) {
        setIsLoading(false);
      }
    }, delayTime);
  };
  const handleRefereshButton = () => {
    setIsLoading(true);
    if (
      getCookie(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY) &&
      getCookie(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY).toLowerCase() !== STATUS_CHECKS.SUCCESS
    ) {
      dispatch(
        showSnackBar({
          open: true,
          message: getCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY),
          type: STATUS_CHECKS.ERROR
        })
      );
    }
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
        checkIsClientUpdated();
      } else {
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
        if (!showRefreshButton) {
          if ((resp?.data?.cardOnFile?.length || 0) <= cardsCount) {
            timeLapsCount.current = timeLapsCount.current + 1;
          } else {
            stopInterval(clientUpdateInterval);
            setIsLoading(false);
          }
          setClientCardsListData(resp?.data?.cardOnFile);
        } else {
          if ((resp?.data?.cardOnFile?.length || 0) > cardsCount) {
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
          {showRefreshButton && (
            <Box
              disabled={!showRefreshButton}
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
                display: "flex",
                marginRight: "10px"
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
