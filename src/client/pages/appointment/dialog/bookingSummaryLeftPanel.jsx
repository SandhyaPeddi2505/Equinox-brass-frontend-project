import React from "react";
import { Avatar, Box, Divider, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import { getDateTime, getYearMonthDateFormat } from "@utils/date";
import { renderSlot } from "@utils/appointment";
import { renderRecurringText } from "@utils/recurringAppointment";
import { locales } from "@translations";
import { DATE_CONFIG } from "@config/app-config";
import get from "lodash.get";

const BookingSummaryLeftPanel = ({ bookingSummaryData, recurringDetails }) => {
  const { location, services, customerDetails } = bookingSummaryData;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Grid item lg={3} md={3} spacing={4}>
        <Box sx={AppointmentStyles().profileSummaryBox}>
          <Box sx={{ display: "flex", marginBottom: "24px" }}>
            <Avatar />
            <Box sx={{ marginLeft: "12px" }}>
              <Typography sx={AppointmentStyles().profileName}>
                {customerDetails?.lastName} {customerDetails?.firstName}
              </Typography>
              <Typography sx={AppointmentStyles().summarySubTitle}>
                {" "}
                {locales[language].MEMBER_ID} -{customerDetails?.clientId || ""}
              </Typography>
            </Box>
          </Box>
          <Divider sx={{ marginBottom: "28px" }} />
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].CREATION_DATE}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>{getDateTime(new Date(), false)}</Typography>
          </Box>
          {recurringDetails?.length ? (
            <Box sx={{ marginBottom: "28px" }}>
              <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RECURRING_EVENT}</Typography>
              {recurringDetails.map((item) => {
                const selections = item?.recurring?.recurring_type_selections;
                return (
                  <Box sx={{ marginTop: "10px" }} key={item.serviceId}>
                    <Typography sx={AppointmentStyles().summaryDataLabel}>
                      {services?.length ? services.find((e) => e.id === item.serviceId)?.name : ""}{" "}
                    </Typography>{" "}
                    <Typography sx={AppointmentStyles().summaryDataLabel}>
                      {getYearMonthDateFormat(item.recurring.start, DATE_CONFIG.DATE_FORMAR_SLASH)}{" "}
                      {locales[language].TO} {getYearMonthDateFormat(item.recurring.end, DATE_CONFIG.DATE_FORMAR_SLASH)}{" "}
                    </Typography>
                    <Typography sx={AppointmentStyles().summarySubTitle}>
                      {locales[language].OCCURS} {locales[language].EVERY}{" "}
                      {selections &&
                        Object.keys(selections)?.length &&
                        renderRecurringText(
                          selections,
                          item?.recurring?.recurring_type,
                          item?.recurring?.recurring_frequency,
                          language
                        )}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          ) : (
            ""
          )}
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>
              {locales[language].APPOINTMENT_DATE_AND_TIME}
            </Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {getDateTime(bookingSummaryData?.appointmentDate, false)}
            </Typography>
            {services.length
              ? services.map((item) => {
                  if (item) {
                    return (
                      <Typography key={item.id} sx={AppointmentStyles().summaryDataLabel}>
                        {renderSlot(item?.timeSlots?.start)} - {renderSlot(item?.timeSlots?.end)}
                      </Typography>
                    );
                  }
                  return null;
                })
              : ""}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].LOCATION}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {location?.name ? location.name : location?.locationName}
            </Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].PRACTITIONER}</Typography>
            {services?.length
              ? services.map((item) => {
                  if (item) {
                    return (
                      <Typography key={item.id} sx={AppointmentStyles().summaryDataLabel}>
                        {get(item, "selectedPractitioner.name", "").split(" ")[0]}
                      </Typography>
                    );
                  }
                  return null;
                })
              : ""}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].SERVICES}</Typography>
            {services?.length
              ? services.map((item) => {
                  if (item) {
                    return (
                      <Box sx={{ display: "flex", gap: "6px" }} key={item.id}>
                        <Typography sx={AppointmentStyles().summarySubTitle}>
                          {get(item, "selectedPractitioner.name", "").split(" ")[0]}
                        </Typography>
                        <Typography sx={AppointmentStyles().summaryDataLabel}>{item?.name}</Typography>
                      </Box>
                    );
                  }
                  return null;
                })
              : ""}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].ADD_ONS}</Typography>
            {services?.length &&
              services.map((item) => {
                const remainingCount = "+" + (item?.addOns?.length - 1);
                if (item?.addOns?.length) {
                  return (
                    <Box sx={{ display: "flex", gap: "6px" }} key={item.id}>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>
                        {item?.addOns[0].name} {item?.addOns?.length > 1 ? remainingCount : ""}
                      </Typography>
                    </Box>
                  );
                }
                return null;
              })}
          </Box>
        </Box>
      </Grid>
    </>
  );
};

export default BookingSummaryLeftPanel;
