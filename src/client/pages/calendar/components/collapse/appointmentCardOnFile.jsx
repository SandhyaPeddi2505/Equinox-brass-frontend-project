import React, { useRef, useState, useEffect } from "react";
import { Box, Paper, RadioGroup, Button } from "@mui/material";
import axios from "axios";
import CalendarStyles from "../../calendarStyleConstants";
import Backdrop from "@components/loader";
import CardFile from "@pages/client/components/profileComponent/cardFile";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { zeroDollarTransaction } from "@redux/slices/appointmentSlice";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { COOKIE, DELAY, STATUS_CHECKS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { first as _first } from "lodash";
import { clearCookie, getCookie, getCountryStateNameByIds, postAxiosCall, setCookie } from "@utils/common";
import CommonStyleConstants from "@components/CommonStyleConstants";
import { updateGratuity } from "@redux/slices/universalCalendar.slice";
export default function AppointmentCardOnFile({
  appointmentDetails,
  selectedEvent,
  currentUserId,
  setCardSelectionUpdated
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const dispatch = useDispatch();
  const { language } = globalReducer;
  const [isLoading, setIsLoading] = useState(false);
  const [clientCardsList, setClientCardsList] = useState([]);
  const [clientDetails, setClientDetails] = useState([]);
  const [cardSelected, setCardSelected] = useState(null);
  const [selectedCardPaySourceId, setSelectedCardPaySourceId] = useState(appointmentDetails?.paysourceId || null);
  const [isSaveEnable, setIsSaveEnable] = useState(false);
  const cardsCount = useRef(0);
  const [isAdyenPilot, setIsAdyenPilot] = useState(false);

  const handleCardChange = (event) => {
    if (event?.target?.value) {
      setCardSelected(event.target.value);
      getAuthZeroTransaction(event.target.value);
    } else setCardSelected(null);
  };

  const isAdyenPilotPayment = async (facilityId) => {
    await axios
      .get(`${process.env.EQUINOX_API_HOST}/v6/payment/adyen/pilot/${facilityId}`)
      .then((response) => {
        setIsAdyenPilot(response?.data?.adyenPilotClub);
      })
      .catch((e) => {
        return false;
      });
  };

  const getAuthZeroTransaction = (selectedCardNumber) => {
    let payload = {
      facilityId: appointmentDetails?.locationId, // -- -> Location Id
      memberId: appointmentDetails?.customer?.externalId, // ---> Member Id / external Id
      paySourceId: _first(clientCardsList?.filter((x) => x.paySourceId === Number(selectedCardNumber)))?.paySourceId,
      isStaffFacing: true
    };
    if (isAdyenPilot) {
      payload = {
        ...payload,
        source: "SPA",
        channel: "Web",
        paymentGateway: "Adyen",
        homeFacilityId: clientDetails?.clientHomeExternalFaicilityId,
        threeDSReturnUrl: window.location.origin
      };
    }
    setIsLoading(true);
    dispatch(zeroDollarTransaction(payload))
      .unwrap()
      .then((resp) => {
        setIsLoading(false);
        if (
          resp?.data?.transactionDetails?.processorMessage?.toLowerCase() === locales[language].APPROVED.toLowerCase()
        ) {
          dispatch(
            showSnackBar({
              open: true,
              message: resp?.data?.transactionDetails?.processorMessage,
              type: STATUS_CHECKS.SUCCESS
            })
          );
          //   handleIsCardAdded(true);
          setIsSaveEnable(true);
          setSelectedCardPaySourceId(payload.paySourceId);
        } else {
          dispatch(
            showSnackBar({
              open: true,
              message: resp?.data?.transactionDetails?.processorMessage,
              type: STATUS_CHECKS.ERROR
            })
          );
          //   handleIsCardAdded(false);
          setCardSelected(null);
          setIsSaveEnable(false);
        }
      })
      .catch((err) => {
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
        // handleIsCardAdded(false);
        setCardSelected(null);
        setIsSaveEnable(false);
      });
  };
  const updateCardAPI = () => {
    setIsLoading(true);
    const payload = {
      body: {
        modifiedBy: Number(currentUserId),
        clientId: selectedEvent?.clientId?.toString(),
        payment: {
          paySourceId: String(selectedCardPaySourceId),
          gratuity: null
        }
      },
      params: {
        eventInstanceId: selectedEvent?.eventInstanceId
      }
    };
    dispatch(updateGratuity(payload))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].CARD_UPDATED_SUCCESSFULLY,
            type: "success"
          })
        );
        setIsLoading(false);
        setIsSaveEnable(false);
        setCardSelectionUpdated(true);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
        setCardSelectionUpdated(null);
      });
  };

  useEffect(() => {
    if (clientDetails?.clientHomeExternalFaicilityId) {
      isAdyenPilotPayment(clientDetails?.clientHomeExternalFaicilityId);
    }
  }, [clientDetails]);

  useEffect(() => {
    setIsLoading(true);
    dispatch(getClientDetails(appointmentDetails?.customer?.externalId))
      .unwrap()
      .then((resp) => {
        cardsCount.current = resp?.data?.cardOnFile?.length;
        setClientDetails(resp?.data);
        setClientCardsList(resp?.data?.cardOnFile);
        setCardSelected(
          _first(resp?.data?.cardOnFile?.filter((x) => x.paySourceId === Number(appointmentDetails?.paysourceId)))
            ?.cardNumber
        );
        setIsLoading(false);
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
  }, []);
  // Add Card Functionality
  const redirectURL = process.env.PAYMENT_APP_HOST;
  const timeLapsCount = useRef(0);
  const isAddCardUpdated = useRef(false);
  const [showRefreshButton, setShowRefreshButton] = useState(false);
  const delayTime = DELAY.CLIENT_ADD_CARD;

  const cookieOptions = {
    expires: new Date(Date.now() + 20 * 60 * 1000),
    domain: ".equinox.com",
    secure: true
  };

  const handleAddCard = async () => {
    clearCookie(COOKIE.CLIENT_ADD_CARD.CONFIRM_MSG.KEY);
    const productToken = await getAddCardTokenDetails();
    setCookie(COOKIE.PAYMENT_ADD_CARD.SOURCE.KEY, COOKIE.PAYMENT_ADD_CARD.SOURCE.VALUE, cookieOptions);
    setCookie(COOKIE.PAYMENT_ADD_CARD.PRODUCT_TOKEN.KEY, productToken.data.result, cookieOptions);
    setCookie(COOKIE.PAYMENT_ADD_CARD.REFERRER.KEY, COOKIE.PAYMENT_ADD_CARD.REFERRER.VALUE, cookieOptions);
    setCookie(
      COOKIE.PAYMENT_ADD_CARD.USERINFO.KEY,
      JSON.stringify({
        country: clientDetails?.countryCode?.toUpperCase(),
        homeFacilityId: clientDetails?.clientHomeExternalFaicilityId
      }),
      cookieOptions
    );

    window.open(redirectURL);
    handleReferesh();
  };
  const getAddCardTokenDetails = () => {
    const custData = clientDetails;
    const { state } = getCountryStateNameByIds(custData?.countryId, custData?.stateId);
    const payload = {
      memberId: custData?.externalId,
      name: custData?.name,
      country: custData?.countryCode?.toUpperCase(),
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

  const updateClientCardsList = (clientUpdateInterval) => {
    const custData = clientDetails;
    dispatch(getClientDetails(custData?.externalId))
      .unwrap()
      .then((resp) => {
        if (!showRefreshButton) {
          if ((resp?.data?.cardOnFile?.length || 0) <= cardsCount.current) {
            timeLapsCount.current = timeLapsCount.current + 1;
          } else {
            stopInterval(clientUpdateInterval);
            setIsLoading(false);
          }
          setClientCardsList(resp?.data?.cardOnFile);
        } else {
          if ((resp?.data?.cardOnFile?.length || 0) > cardsCount.current) {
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
  const stopInterval = (intervalId) => {
    clearInterval(intervalId);
  };

  return isLoading ? (
    <Backdrop open={isLoading} />
  ) : (
    <Paper elevation={0} sx={CalendarStyles().paymentCardPaper}>
      <Box sx={CalendarStyles().paymentCardContainer}>
        <RadioGroup
          onChange={handleCardChange}
          aria-labelledby="demo-radio-buttons-group-label"
          defaultValue={cardSelected}
          name="radio-buttons-group"
          sx={{ display: "flex" }}
        >
          {clientCardsList?.length
            ? clientCardsList.map((item) => {
                const isChecked = Number(item.paySourceId) === Number(selectedCardPaySourceId);
                return (
                  <Box key={item} sx={CalendarStyles().paymentCardBox}>
                    <CardFile
                      key={item.cardNumber}
                      isEdit={true}
                      card={{
                        ...item,
                        isChecked
                      }}
                    />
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
            sx={CalendarStyles().addNewGiftCard}
          >
            <RefreshIcon style={{ alignSelf: "center", fontSize: "20px" }} />
            {locales[language].REFRESH}{" "}
          </Box>
        )}
        <Box
          onClick={() => {
            handleAddCard();
          }}
          sx={CalendarStyles().addNewCard}
        >
          {locales[language].ADD_NEW_CARD}{" "}
        </Box>

        <Box sx={CalendarStyles().saveCardButton}>
          <Button
            disabled={!isSaveEnable}
            type="button"
            onClick={() => {
              updateCardAPI();
            }}
            sx={CommonStyleConstants().confirmSaveButton}
          >
            <Box>{locales[language].SAVE}</Box>
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}
