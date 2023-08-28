import React, { useState, useRef } from "react";
import { Box, Paper, RadioGroup, Typography } from "@mui/material";
import { locales } from "@translations";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useSelector, useDispatch } from "react-redux";
import CardFile from "@pages/client/components/profileComponent/cardFile";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { showSnackBar } from "@redux/slices/global";
import { getCountryStateNameByIds, postAxiosCall } from "@utils/common";
import cookies from "browser-cookies";
import RefreshIcon from "@mui/icons-material/Refresh";
import Backdrop from "@components/loader";
import { COUNTRY_NAMES, COOKIE, STATUS_CHECKS } from "@config/app-config";

function PaymentDetails({ clientCardsList, grandTotal, handleCardChange, handleIsCardAdded, cardSelected }) {
  const customerDetails = useSelector((state) => state.clientDetails?.data?.data);
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const { language } = globalReducer;
  const [showRefreshIcon, setShowRefreshIcon] = useState(false);
  const [clientCardsListData, setClientCardsListData] = useState(clientCardsList);
  const [isLoading, setIsLoading] = useState(false);
  const delayTime = 3 * 60 * 1000;
  const isAddCardUpdated = useRef(false);
  const handleAddCard = async () => {
    const productToken = await getAddCardTokenDetails();
    const redirectURL = process.env.PAYMENT_APP_HOST;
    const cookieOptions = {
      expires: new Date(Date.now() + 20 * 60 * 1000),
      domain: ".equinox.com",
      secure: true
    };

    cookies.set(COOKIE.PAYMENT_ADD_CARD.SOURCE.KEY, COOKIE.PAYMENT_ADD_CARD.SOURCE.VALUE, cookieOptions);
    cookies.set(COOKIE.PAYMENT_ADD_CARD.PRODUCT_TOKEN.KEY, productToken.data.result, cookieOptions);
    cookies.set(COOKIE.PAYMENT_ADD_CARD.REFERRER.KEY, COOKIE.PAYMENT_ADD_CARD.REFERRER.VALUE, cookieOptions);

    window.open(redirectURL);
    handleReferesh();
  };

  const checkAddCardConfirmCookie = (intervalId) => {
    if (cookies.get(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY)) {
      if (cookies.get(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY).toLocaleLowerCase() === STATUS_CHECKS.SUCCESS) {
        setShowRefreshIcon(false);
        cookies.erase(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY);
        isAddCardUpdated.current = false;
        stopInterval(intervalId);

        setTimeout(() => {
          updateClientCardsList();
          setIsLoading(false);
        }, 5000);
      } else {
        setShowRefreshIcon(false);
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: cookies.get(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY),
            type: STATUS_CHECKS.ERROR
          })
        );
        isAddCardUpdated.current = false;
        cookies.erase(COOKIE.PAYMENT_ADD_CARD.CONFIRM_MSG.KEY);
        stopInterval(intervalId);
      }
    } else {
      isAddCardUpdated.current = true;
    }
  };

  const handleReferesh = () => {
    setIsLoading(true);
    const intervalId = setInterval(() => {
      checkAddCardConfirmCookie(intervalId);
    }, 2000); // Interval is set to 2000 milliseconds (1 second)

    setTimeout(() => {
      stopInterval(intervalId);
      if (isAddCardUpdated.current) {
        setShowRefreshIcon(true);
      } else {
        setShowRefreshIcon(false);
      }
      setIsLoading(false);
    }, delayTime);
  };
  const stopInterval = (intervalId) => {
    clearInterval(intervalId);
  };

  const getAddCardTokenDetails = () => {
    const { country, state } = getCountryStateNameByIds(customerDetails?.countryId, customerDetails?.stateId);
    const payload = {
      memberId: customerDetails?.externalId,
      name: customerDetails?.name,
      country: country || COUNTRY_NAMES.US,
      city: customerDetails?.city,
      state,
      postalCode: "",
      email: customerDetails?.email
    };

    return postAxiosCall(payload);
  };

  const updateClientCardsList = () => {
    dispatch(getClientDetails(customerDetails?.externalId))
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

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <Paper disableElevation sx={AppointmentStyles().paymentCardPaper}>
      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
        <Typography sx={AppointmentStyles().paymentCardDescription}>
          {" "}
          {locales[language].PLEASE_SELECT_CARD} ${grandTotal}
        </Typography>
        <RadioGroup
          onChange={handleCardChange}
          aria-labelledby="demo-radio-buttons-group-label"
          defaultValue={cardSelected}
          name="radio-buttons-group"
          sx={{ display: "flex" }}
        >
          {clientCardsListData?.length
            ? clientCardsListData.map((item) => {
                return (
                  <Box key={item} sx={AppointmentStyles().paymentCardBox}>
                    <CardFile key={item.cardNumber} isEdit={true} card={item} />
                  </Box>
                );
              })
            : ""}
        </RadioGroup>
        {showRefreshIcon && (
          <Box>
            <RefreshIcon onClick={handleReferesh} />
          </Box>
        )}
        <Box
          disabled={!showRefreshIcon}
          onClick={() => {
            handleAddCard();
          }}
          sx={AppointmentStyles().addNewGiftCard}
        >
          {locales[language].ADD_NEW_CARD}{" "}
        </Box>
      </Box>
    </Paper>
  );
}

export default PaymentDetails;
