import React, { useState, useMemo } from "react";
import PropTypes from 'prop-types';
import { Button, Typography, Box, Grid } from "@mui/material";
import { sendSpaWaiverEmail } from "@redux/slices/waverForm.slice";
import { useDispatch, useSelector } from "react-redux";
import { locales } from "@translations";
import { TIME_FORMAT } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { getWaiverLink } from "../../../../../config/api-config";
import CalendarStyles from "../calendarStyleConstants";
import refresh from "@assets/images/svg/refresh.svg";
import moment from "moment";
import Backdrop from "@components/loader";
import { getDateFormatByCountry, getDateTime } from "@utils/date";
import { getSelectedCountryCode, decryptBase64ToJSONArray, isRunningInReactNativeWebView, openExternalUrl } from "@utils/common";
import useDeviceType from "@hooks/useDeviceType";

const SpaWaiverForm = ({ waiverMetaData, eventInstanceId, clientId, onRefresh, isClientDetailsPage = false, hasClientAppointmentHistory = false }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const localizedText = useMemo(() => locales[language] || {}, [language]);
  const  defaultLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  const styles = CalendarStyles();
  const isReactNativeApp = isRunningInReactNativeWebView();
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const apptDate = moment.tz(waiverMetaData?.appointmentDateTime, defaultLocation?.timezone).format(dateFormat);
  const apptTime = moment.tz(waiverMetaData?.appointmentDateTime, defaultLocation?.timezone).format(TIME_FORMAT.TIME);
  const appointmentDateTime = `${apptDate} | ${apptTime}`;
  const isDesktop = useDeviceType();

  const handleRefresh = () => {
    if (!onRefresh) return;
    setRefreshing(true);
    onRefresh()
      .catch((err) => {
        console.error("Refresh failed:", err);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      })
      .finally(() => setRefreshing(false));
  };

  const handleOpenWaiver = () => {
    if (isRunningInReactNativeWebView()) {
      openExternalUrl(`${getWaiverLink()}waiver?metaToken=${waiverMetaData?.token}`);
      return;
    }
    window.open(`${getWaiverLink()}waiver?metaToken=${waiverMetaData?.token}`, "_blank");
  };

  const handleEmailWaiver = () => {
    if (!clientId || !eventInstanceId) return;
    setLoading(true);
    dispatch(sendSpaWaiverEmail({ eventInstanceId, clientId }))
      .unwrap()
      .then((res) => {
        setLoading(false);
        if (res && (res.success === true || Object.keys(res).length === 0)) {
          dispatch(
            showSnackBar({
              open: true,
              message: localizedText.WAIVER_EMAIL_SENT,
              type: "success"
            })
          );
        } else {
          dispatch(
            showSnackBar({
              open: true,
              message: res?.message || localizedText.WAIVER_EMAIL_ERROR,
              type: "error"
            })
          );
        }
      })
      .catch((err) => {
        setLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err?.message,
            type: "error"
          })
        );
      });
  };

  const renderSignedWaiverUI = () => {
    const formattedDateTime = waiverMetaData?.signedDate
      ? getDateTime(waiverMetaData?.signedDate, true)
      : "-";
    const waiverDetails = [
      { label: localizedText.NAME, value: waiverMetaData?.name },
      { label: localizedText.DATE_TIME, value: formattedDateTime },
      { label: localizedText.IP_ADDRESS, value: waiverMetaData?.ipAddress },
      { label: localizedText.EMAIL, value: waiverMetaData?.email },
      { label: localizedText.VERSION, value: waiverMetaData?.waiverVersion },

      ...(isClientDetailsPage && waiverMetaData?.appointmentDateTime
        ? [{
            label: localizedText.APPOINTMENT_DATE_TIME,
            value: appointmentDateTime || "--"
          }]
        : [])
    ];

    return (
      <Box>
        <Typography sx={styles.spaWaiverHeadingStyle}>
          {isClientDetailsPage
            ? localizedText.MOST_RECENT_SPA_WAIVER_SIGNATURE
            : localizedText.SPA_WAIVER_SIGNATURE}:
        </Typography>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          {waiverDetails.map(({ label, value }) => (
            <Grid item xs={12} sm={6} md={4} key={label}>
              <Typography sx={styles.spaWaiverLabelKey}>{label}</Typography>
              <Typography sx={styles.spaWaiverLabelValue}>
                {value || "-"}
              </Typography>
            </Grid>
          ))}
        </Grid>
        {isClientDetailsPage === true && (
          <Typography sx={{ fontSize: "12px", mt: 2 }}>
            {localizedText.SPA_WAIVER_SIGNATURE_INFO_TEXT}
          </Typography>
        )}
      </Box>
    );
  };

  const renderClientDetailsWaiverUI = () => (
    <Box>
      <Typography
        sx={{ ...styles.spaWaiverLabelStyle, fontWeight: 700, mb: 3 }}
      >
        {localizedText.SPA_SIGNATURE_NOT_FOUND}
      </Typography>

      <Box sx={styles.spaWaiverButtonContainer}>
      { hasClientAppointmentHistory && waiverMetaData?.token && !isReactNativeApp && isDesktop && ( 
        <>
          <Button
            onClick={handleOpenWaiver}
            disabled={loading}
            sx={styles.spaWaiverButtonStyle}
          >
            {loading ? "Signing..." : localizedText.SPA_SIGN_WAIVER}
          </Button>
          <Button
            onClick={handleRefresh}
            disabled={loading || refreshing}
            sx={{
              minWidth: 40,
              padding: 1,
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <img src={refresh} alt="Refresh" style={{ width: 20, height: 20 }} />
          </Button>
        </>
      )}
      </Box>
      <Typography sx={{ fontSize: "12px", mt: 2 }}>
        {localizedText.SPA_WAIVER_SIGNATURE_INFO_TEXT}
      </Typography>
    </Box>
  );
  const renderClientDetailsSignedWaiverUI = () => (
    <Box>
      <Typography sx={{ ...styles.spaWaiverLabelStyle, fontWeight: 700, mb: 3 }}>
        {localizedText.SPA_SIGNATURE_NOT_FOUND}
      </Typography>
      <Box sx={styles.spaWaiverButtonContainer}> 
      {!isReactNativeApp && isDesktop && (
        <Button
          onClick={handleOpenWaiver}
          disabled={loading}
          sx={styles.spaWaiverButtonStyle}
        >
          {loading ? "Signing..." : localizedText.SPA_SIGN_WAIVER}
        </Button>
      )}
          <Button
            onClick={handleEmailWaiver}
            disabled={loading}
            sx={styles.spaWaiverButtonStyle}
          >
            {localizedText.SPA_EMAIL_WAIVER}
          </Button>
        <Button
          onClick={handleRefresh}
          disabled={loading || refreshing}
          sx={{
            minWidth: 40,
            padding: 1,
            borderRadius: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <img src={refresh} alt="Refresh" style={{ width: 20, height: 20 }} />
        </Button>
    </Box>
  </Box>
  );
  const renderUnSignedWaiverUI = () => {
    return isClientDetailsPage
    ? renderClientDetailsWaiverUI()
    : renderClientDetailsSignedWaiverUI();
  };

  return (
    <><Backdrop open={refreshing || loading} />
      <Box sx={styles.spaWaiverWrapperBox}>
        {waiverMetaData?.signed === true ? renderSignedWaiverUI() : renderUnSignedWaiverUI()}
      </Box>
    </>
  );
};

SpaWaiverForm.propTypes = {
  waiverMetaData: PropTypes.shape({
    appointmentDateTime: PropTypes.string,
    token: PropTypes.string,
    signed: PropTypes.bool,
    name: PropTypes.string,
    signedDate: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date)
    ]),
    ipAddress: PropTypes.string,
    email: PropTypes.string,
    version: PropTypes.string,
    appointmentDate: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date)
    ]),
    waiverVersion: PropTypes.string
  }),
  eventInstanceId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  clientId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onRefresh: PropTypes.func.isRequired,
  isClientDetailsPage: PropTypes.bool,
  hasClientAppointmentHistory: PropTypes.bool
};

export default SpaWaiverForm;
