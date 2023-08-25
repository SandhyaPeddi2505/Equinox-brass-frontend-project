import React, { useState } from "react";
import { Box, Paper, RadioGroup, Typography } from "@mui/material";
import { locales } from "@translations";
import AppointmentStyles from "../AppointmentStyleConstants";
import { useSelector, useDispatch } from "react-redux";
import CardFile from "@pages/client/components/profileComponent/cardFile";
import { useNavigate } from "react-router-dom";
import { getAddCardToken } from "@redux/slices/appointmentSlice";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { showSnackBar } from "@redux/slices/global";
import { getCountryStateNameByIds, postAxiosCall } from "@utils/common";
import cookies from "browser-cookies";
import RefreshIcon from "@mui/icons-material/Refresh";
import Backdrop from "@components/loader";

function PaymentDetails({ clientCardsList, grandTotal, handleCardChange }) {
  const customerDetails = useSelector((state) => state.clientDetails?.data?.data);
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const { language } = globalReducer;
  const [showRefreshIcon, setShowRefreshIcon] = useState(false);
  const [clientCardsListData, setClientCardsListData] = useState(clientCardsList);
  const [isLoading, setIsLoading] = useState(false);
  const delayTime = 3 * 60 * 10000;

  const handleAddCard = async () => {
    const productToken = await getAddCardTokenDetails();
    const redirectURL = process.env.PAYMENT_APP;
    const cookieOptions = {
      expires: new Date(Date.now() + 20 * 60 * 1000),
      domain: ".equinox.com",
      secure: true
    };

    cookies.set("source", "spaApp", cookieOptions);
    cookies.set("productToken", productToken.data.result, cookieOptions);
    cookies.set("referrer", "/appointment", cookieOptions);

    window.open(redirectURL);
    handleReferesh();
  };

  const checkAddCardConfirmCookie = (intervalId) => {
    if (cookies.get("AddCardConfirmMessage")) {
      if (cookies.get("AddCardConfirmMessage") === "success") {
        setIsLoading(false);
        cookies.erase("AddCardConfirmMessage");
        stopInterval(intervalId);
        updateClientCardsList();
      } else {
        setIsLoading(false);
        cookies.erase("AddCardConfirmMessage");
        stopInterval(intervalId);
      }
    }
  };

  const handleReferesh = () => {
    setIsLoading(true);
    const intervalId = setInterval(() => {
      checkAddCardConfirmCookie(intervalId);
    }, 2000); // Interval is set to 2000 milliseconds (1 second)

    setTimeout(() => {
      stopInterval(intervalId);
      setShowRefreshIcon(true);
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
      country,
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
            type: "error"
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
          defaultValue="female"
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
