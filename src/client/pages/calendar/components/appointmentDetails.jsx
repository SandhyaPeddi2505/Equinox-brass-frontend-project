import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PERMISSIONS } from "@config/app-config";
import { Box, Button, Grid, Paper, Tab, Tabs, Typography } from "@mui/material";
import AppointmentCancelDialog from "@pages/calendar/components/dialog/appointmentCancelDialog.jsx";
import AppointmentSuccessDialog from "@pages/calendar/components/dialog/appointmentSuccessDialog.jsx";
import Backdrop from "@components/loader";
import CalendarStyles from "../calendarStyleConstants";
import CheckInIcon from "@assets/images/svg/checkInIcon.svg";
import CheckedInIcon from "@assets/images/svg/checked-in-icon.svg";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import Notes from "./tabs/notes";
import PaymentDetails from "./paymentDetails";
import ProfileDetails from "./tabs/profileDetails";
import ServiceDetails from "../components/tabs/serviceDetails";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import dialogUserImg from "@assets/images/user-img.png";
import { getCachedUser } from "@config/msal-auth";
import { getCapitalizedText, getFullServiceName } from "@utils/appointment";
import { getEventDetails, updateCheckIn, getCancelReasons } from "@redux/slices/universalCalendar.slice";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import UpdateAppointmentDialog from "@pages/appointment/dialog/updateAppointmentDialog";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import { emitter } from "@utils/emitter";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { isEmpty } from "lodash";
import { styleData } from "@pages/practitioner/practitionerStyles";
import leftBackArrow from "@assets/images/svg/left-back-arrow.svg";
import { renderMemberStatus } from "@utils/calender";
import { hasAccess } from "@utils/client";
import { appointment as APPOINTMENT_PATH } from "@routes/routePaths";
import { getYearMonthDateFormat } from "@utils/date";

const AppointmentDetails = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const dispatch = useDispatch();
  const [customerData, setCusomerData] = useState({});
  const location = useLocation();
  const selectedEvent = location?.state?.selectedEvent;
  const [isLoading, setLoading] = useState(false);
  const [isCheckIn, setIsCheckIn] = useState(false);
  const [appointmentCancel, setAppointmentCancel] = useState(false);
  const [appointmentSuccess, setAppointmentSuccess] = useState(false);
  const [isOpenAppointmentDialog, setIsOpenAppointmentDialog] = useState(false);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [appointmentDetails, setAppointmentDetails] = useState(null);
  const [updateAppointmentData, setUpdateAppointmentData] = useState(null);
  const [isPaid, setIsPaid] = useState(false);
  const [cancellationReasons, setCancellationReasons] = useState([]);
  const navigate = useNavigate();

  let userLocations = [];

  if (!isEmpty(localStorage.getItem("userLocationRoles"))) {
    userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles")) || [];
  }

  // Get Cancellation Reasons
  useEffect(() => {
    dispatch(getCancelReasons())
      .unwrap()
      .then((res) => {
        setCancellationReasons(res?.data);
      })
      .catch(() => {});
  }, []);
  const fetchEventDetails = () => {
    setLoading(true);
    const params = {
      appointmentId: selectedEvent?.id,
      clientId: selectedEvent?.customerId
    };
    dispatch(getEventDetails(params))
      .unwrap()
      .then((resp) => {
        if (resp) {
          setUpdateAppointmentData(resp);
          setCusomerData(resp.customer);
          setIsCheckIn(resp.customer?.isCheckedIn);
          setIsPaid(resp.customer?.isPaid);
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  const isSkipFirstRun = useRef(true);
  useEffect(() => {
    if (isSkipFirstRun.current) {
      isSkipFirstRun.current = false;
      return;
    }
    fetchEventDetails();
  }, []);

  const isSkipSecondRun = useRef(true);
  useEffect(() => {
    if (isSkipSecondRun.current) {
      isSkipSecondRun.current = false;
      return;
    }
    if (isCheckIn) {
      fetchEventDetails();
    }
  }, [isCheckIn]);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleCheckIn = () => {
    const body = {
      params: {
        isCheckIn: !customerData?.isCheckIn,
        clientId: selectedEvent?.customerId,
        appointmentId: selectedEvent?.id,
        updatedBy: getCachedUser().username?.toLowerCase()
      },
      body: {}
    };
    dispatch(updateCheckIn(body))
      .unwrap()
      .then((resp) => {
        if (resp) {
          setIsCheckIn(true);
        }
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setIsOpenAppointmentDialog(false);
  };
  const handleBackButton = () => {
    const selectedDate = getYearMonthDateFormat(selectedEvent?.date);
    navigate(APPOINTMENT_PATH, { state: { selectedDate } });
  };

  // RESETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({});
  }, []);

  const handleParentClose = () => {
    setAppointmentDetails(null);
  };
  return !isLoading ? (
    <>
      {isOpenSuccessPopup && (
        <SuccessPopUp
          open={isOpenSuccessPopup}
          onClose={() => setIsOpenSuccessPopup(false)}
          successData={successData}
          isRescheduling={true}
        />
      )}
      {isOpenAppointmentDialog && (
        <UpdateAppointmentDialog
          appointmentDetails={appointmentDetails}
          isOpen={isOpenAppointmentDialog}
          onClose={() => setIsOpenAppointmentDialog(false)}
          handleAppointmentSuccess={handleAppointmentSuccess}
          setSuccessData={(data) => setSuccessData(data)}
          isOpenSuccessPopup={isOpenSuccessPopup}
          setIsOpenSuccessPopup={setIsOpenSuccessPopup}
          successData={successData}
          handleParentClose={handleParentClose}
        />
      )}
      <Box sx={CalendarStyles().backButtonContainer}>
        <Button onClick={handleBackButton} disableRipple sx={styleData.backButton}>
          <img src={leftBackArrow} style={{ marginRight: "8px" }} />
          {locales[language].BACK}
        </Button>
      </Box>
      <br />
      <br />
      <AppointmentCancelDialog
        open={appointmentCancel}
        onClose={() => setAppointmentCancel(false)}
        setAppointmentSuccess={setAppointmentSuccess}
        customerData={selectedEvent}
        cancellationReasons={cancellationReasons}
      />
      <AppointmentSuccessDialog
        open={appointmentSuccess}
        appointmentDate={selectedEvent?.date}
        onClose={() => setAppointmentSuccess(false)}
      />
      <Grid container spacing={4}>
        <Grid item lg={8} md={8}>
          <Paper variant="outlined" sx={CalendarStyles().clientPaper}>
            <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={CalendarStyles().userHeaderBoxContent}>
                  <img src={dialogUserImg} alt="logo-icon" style={CalendarStyles().profileImageStyle} />
                  <Typography sx={CalendarStyles().profileTypography}>
                    {`${getCapitalizedText(customerData?.firstname)}
                     ${getCapitalizedText(customerData?.lastname)}`}
                    <br />
                    <Box sx={CalendarStyles().customerIdContainer}>
                      <Typography sx={CalendarStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID}
                        <span style={CalendarStyles().customerIdText}> - {customerData?.externalId}</span>
                      </Typography>

                      <Typography sx={CalendarStyles().userHeaderContent}>
                        {!isEmpty(customerData) && renderMemberStatus(customerData?.clientType)}
                      </Typography>
                    </Box>
                  </Typography>
                </Box>
                {!isCheckIn ? (
                  <Typography sx={CalendarStyles().checkInText} onClick={handleCheckIn}>
                    <img height={16} src={CheckInIcon} style={CalendarStyles().checkInIcon} />
                    {locales[language].CHECK_IN}
                  </Typography>
                ) : (
                  <Typography sx={CalendarStyles().checkedInText}>
                    <img height={16} src={CheckedInIcon} />
                    {locales[language].CHECKED_IN}
                  </Typography>
                )}
              </Box>
              <TabContext value={activeTab}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs value={activeTab} onChange={handleChange}>
                    <Tab label={locales[language].SERVICE_DETAILS} value="1" />
                    <Tab label={locales[language].PROFILE_DETAILS} value="2" />
                    <Tab label={locales[language].NOTES} value="3" />
                  </Tabs>
                </Box>
                <TabPanel value="1">
                  <Typography sx={CalendarStyles().notesListTitle}>
                    {getFullServiceName({
                      parentServiceName: updateAppointmentData?.parentServiceName,
                      name: customerData?.serviceDetail?.name
                    })}
                  </Typography>
                  <ServiceDetails service={customerData?.serviceDetail} selectedEvent={selectedEvent} />
                </TabPanel>
                <TabPanel value="2">
                  <Typography sx={CalendarStyles().notesListTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
                  <ProfileDetails profileDetails={customerData?.profileDetails} />
                </TabPanel>
                <TabPanel value="3">
                  <Notes notes={customerData?.appointmentNotes} />
                </TabPanel>
              </TabContext>
            </Box>
          </Paper>
        </Grid>
        <Grid item lg={4} md={4}>
          <PaymentDetails
            customerDetails={customerData}
            serviceDetails={customerData?.serviceDetail}
            servicePaymentDetails={customerData?.servicePaymentDetails}
            productPaymentDetails={customerData?.productPaymentDetails}
            selectedEvent={selectedEvent}
            setIsPaid={setIsPaid}
          />
        </Grid>
      </Grid>
      <Box
        sx={{
          display: "flex",
          justifyContent: "end"
        }}
      >
        {!isEmpty(customerData) && !isPaid ? (
          <>
            {" "}
            {hasAccess(PERMISSIONS.CancelBooking, userLocations) && (
              <Button
                type="submit"
                onClick={() => setAppointmentCancel(true)}
                sx={DialogStyles().appointmentCancelBtnBorder}
              >
                {locales[language].CANCEL_APPOINTMENT}
              </Button>
            )}
            {hasAccess(PERMISSIONS.RescheduleBooking, userLocations) && (
              <Button
                onClick={() => {
                  setIsOpenAppointmentDialog(true);
                  setAppointmentDetails(updateAppointmentData);
                }}
                sx={DialogStyles().proceedButtons}
              >
                {locales[language].RESCHEDULE}
              </Button>
            )}
          </>
        ) : (
          ""
        )}
      </Box>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};
export default AppointmentDetails;
