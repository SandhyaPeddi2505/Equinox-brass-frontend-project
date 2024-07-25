import { Box, Paper, RadioGroup, Typography } from "@mui/material";
import { COOKIE, COUNTRY_NAMES, DELAY, STATUS_CHECKS } from "@config/app-config";
import React, { useRef, useState, useEffect } from "react";
import { clearCookie, getCookie, getCountryStateNameByIds, postAxiosCall, setCookie } from "@utils/common";
import { useDispatch, useSelector } from "react-redux";

import AppointmentStyles from "../AppointmentStyleConstants";
import Backdrop from "@components/loader";
import CardFile from "@pages/client/components/profileComponent/cardFile";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";

function PaymentDetails({
  clientCardsList,
  grandTotal,
  handleCardChange,
  handleIsCardAdded,
  cardSelected,
  setClientCardsList,
  currencyCode,
  setIsCardAdded,
  isSkipCard,
  setIsSkipCard,
  isCardAdded,
  isBtnEnable,
  discountAmount,
  grandTotalValue,
  calculateGrandTotal,
  country,
  homeFacilityId
}) {
  const customerDetails = useSelector((state) => state.clientDetails?.data?.data);
  const customerListData = useSelector((state) => state.addNewClientReducer?.addClientListing?.data?.data);
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const { language } = globalReducer;
  const [isLoading, setIsLoading] = useState(false);
  const [showRefreshButton, setShowRefreshButton] = useState(false);
  const delayTime = DELAY.CLIENT_ADD_CARD;
  const isAddCardUpdated = useRef(false);
  const timeLapsCount = useRef(0);

  const cardsCount = clientCardsList?.length || 0;
  const redirectURL = process.env.PAYMENT_APP_HOST;
  const cookieOptions = {
    expires: new Date(Date.now() + 20 * 60 * 1000),
    path: "/",
    maxAge: 1200,
    domain: process.env.NEXT_PUBLIC_ENVIRONMENT === "localhost" ? "localhost" : ".equinox.com",
    secure: process.env.NEXT_PUBLIC_ENVIRONMENT !== "localhost"
  };

  const handleAddCard = async () => {
    clearCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
    const productToken = await getAddCardTokenDetails();
    setCookie(COOKIE.PAYMENT_ADD_CARD.SOURCE.KEY, COOKIE.PAYMENT_ADD_CARD.SOURCE.VALUE, cookieOptions);
    setCookie(COOKIE.PAYMENT_ADD_CARD.PRODUCT_TOKEN.KEY, productToken.data.result, cookieOptions);
    setCookie(COOKIE.PAYMENT_ADD_CARD.REFERRER.KEY, COOKIE.PAYMENT_ADD_CARD.REFERRER.VALUE, cookieOptions);
    setCookie(COOKIE.PAYMENT_ADD_CARD.USERINFO.KEY, JSON.stringify({ country, homeFacilityId }), cookieOptions);

    window.open(redirectURL);
    handleReferesh();
  };
  const handleSkipCard = () => {
    setIsSkipCard(!isSkipCard);
  };
  useEffect(() => {
    if (isSkipCard) {
      setIsCardAdded(true);
    } else if (isBtnEnable) {
      setIsCardAdded(true);
    } else {
      setIsCardAdded(false);
    }
  }, [isSkipCard, isBtnEnable]);
  const getAddCardTokenDetails = () => {
    const custData = customerListData || customerDetails;
    const { state } = getCountryStateNameByIds(custData?.countryId, custData?.stateId);
    const payload = {
      memberId: custData?.externalId,
      name: custData?.name,
      country: custData?.countryCode?.toUpperCase() || COUNTRY_NAMES.US,
      city: custData?.city,
      state,
      postalCode: custData?.zip || "",
      email: custData?.email
    };
    return postAxiosCall(payload);
  };

  const handleReferesh = () => {
    timeLapsCount.current = 0;
    setIsLoading(true);
    const intervalId = setInterval(() => {
      checkAddCardConfirmCookie(intervalId);
    }, 2000); // Interval is set to 2000 milliseconds (1 second)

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
    setTimeout(() => {
      stopInterval(clientUpdateInterval);
    }, 12000);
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
    if (getCookie(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY)) {
      if (getCookie(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY).toLowerCase() === STATUS_CHECKS.SUCCESS) {
        setIsLoading(true);
        stopInterval(intervalId);
        isAddCardUpdated.current = false;
        checkIsClientUpdated();
      } else {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: getCookie(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY),
            type: STATUS_CHECKS.ERROR
          })
        );
        isAddCardUpdated.current = false;
        clearCookie(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY);
        stopInterval(intervalId);
      }
    } else {
      isAddCardUpdated.current = true;
    }
  };

  const stopInterval = (intervalId) => {
    clearInterval(intervalId);
  };

  const updateClientCardsList = (clientUpdateInterval) => {
    const custData = customerListData || customerDetails;
    dispatch(getClientDetails(custData?.externalId))
      .unwrap()
      .then((resp) => {
        if (!showRefreshButton) {
          if ((resp?.data?.cardOnFile?.length || 0) <= cardsCount) {
            timeLapsCount.current = timeLapsCount.current + 1;
          } else {
            stopInterval(clientUpdateInterval);
            setIsLoading(false);
          }
          setClientCardsList(resp?.data?.cardOnFile);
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
          setClientCardsList(resp?.data?.cardOnFile);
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
  const skipCardStyle = isSkipCard ? { cursor: "not-allowed" } : { cursor: "pointer" };
  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <Paper disableElevation sx={AppointmentStyles().paymentCardPaper}>
      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
        <Typography sx={AppointmentStyles().paymentCardDescription}>
          {" "}
          {locales[language].PLEASE_SELECT_CARD} {currencyCode}
          {discountAmount > 0 ? grandTotalValue : calculateGrandTotal()}
        </Typography>
        <RadioGroup
          onChange={handleCardChange}
          aria-labelledby="demo-radio-buttons-group-label"
          defaultValue={cardSelected}
          name="radio-buttons-group"
          sx={{ display: "flex" }}
          style={{ skipCardStyle }}
        >
          {clientCardsList?.length
            ? clientCardsList.map((item) => {
                return (
                  <Box key={item.cardNumber} sx={AppointmentStyles().paymentCardBox}>
                    <CardFile disabled={isSkipCard} key={item.cardNumber} isEdit={true} card={item} />
                  </Box>
                );
              })
            : ""}
        </RadioGroup>
        {showRefreshButton && (
          <Box
            disabled={!showRefreshButton}
            onClick={() => {
              handleRefereshButton();
            }}
            sx={AppointmentStyles().addNewGiftCard}
            style={{ skipCardStyle }}
          >
            <RefreshIcon style={{ alignSelf: "center", fontSize: "20px" }} />
            {locales[language].REFRESH}{" "}
          </Box>
        )}
        <Box
          disabled={!showRefreshButton || isSkipCard}
          onClick={() => {
            handleAddCard();
          }}
          sx={AppointmentStyles().addNewGiftCard}
        >
          {locales[language].ADD_NEW_CARD}{" "}
        </Box>
        <Box
          onClick={() => {
            handleSkipCard();
          }}
          sx={AppointmentStyles().addNewGiftCard}
          style={isSkipCard ? { background: "#8C71DF", color: "#fff" } : { background: "#fff", color: "#333" }}
        >
          {locales[language].SKIP_CARD} {isSkipCard ? "*" : ""}
        </Box>
      </Box>
    </Paper>
  );
}

export default PaymentDetails;
