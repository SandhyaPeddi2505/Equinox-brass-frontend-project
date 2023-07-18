import React from "react";
import { Avatar, Box, Divider, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import { getDateTime, getYearMonthDateFormat } from "@utils/date";
import { renderSlot } from "@utils/appointment";
import { daysCheckBoxes } from "@utils/recurringAppointment";
import { locales } from "@translations";
import { DATE_CONFIG, constants } from "@config/app-config";

const BookingSummaryLeftPanel = ({ bookingSummaryData, recurringDetails }) => {
  const { location, services, customerDetails } = bookingSummaryData;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const renderRecurringText = (selections, recurringType, recurringFrequency) => {
    switch (recurringType) {
      case constants.DAY:
        return <>{selections.day > 1 ? `${selections.day} ${locales[language].DAYS}` : locales[language].DAY}</>;
      case constants.MONTH:
        return <>{recurringFrequency > 1 ? `${recurringFrequency} ${locales[language].MONTHS} ` : ""}</>;
      case constants.WEEK:
        const selectedDays = daysCheckBoxes.filter((dayCheckBox) => selections.week.includes(dayCheckBox.id));

        let dayString = "";
        if (selectedDays.length === 7) {
          dayString = locales[language].EVERYDAY;
        } else {
          dayString = selectedDays.map((dayCheckBox, idx) => (idx > 0 ? ", " : "") + dayCheckBox.name).join("");
        }
        return (
          <>
            {recurringFrequency > 1 ? `${recurringFrequency} ${locales[language].WEEKSON}` : ""}
            {dayString}
          </>
        );
    }
  };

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
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].DATE}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {getDateTime(bookingSummaryData?.appointmentDate, false)}
            </Typography>
          </Box>
          {recurringDetails?.length ? (
            <Box sx={{ marginBottom: "28px" }}>
              <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RECURRING_EVENT}</Typography>
              {recurringDetails.map((item) => {
                const selections = item?.recurring?.recurring_type_selections;
                return (
                  <>
                    <Typography sx={AppointmentStyles().summaryDataLabel}>
                      {services?.length ? services.find((e) => e.id === item.serviceId)?.name : ""} -{" "}
                      {getYearMonthDateFormat(item.recurring.start, DATE_CONFIG.DATE_FORMAR_SLASH)} -{" "}
                      {getYearMonthDateFormat(item.recurring.end, DATE_CONFIG.DATE_FORMAR_SLASH)}{" "}
                    </Typography>
                    <Typography sx={AppointmentStyles().summarySubTitle}>
                      {locales[language].OCCURS} {locales[language].EVERY}
                      {selections &&
                        Object.keys(selections)?.length &&
                        renderRecurringText(
                          selections,
                          item?.recurring?.recurring_type,
                          item?.recurring?.recurring_frequency
                        )}
                    </Typography>
                  </>
                );
              })}
            </Box>
          ) : (
            ""
          )}
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].TIME}</Typography>
            {services.length &&
              services.map((item) => {
                if (item) {
                  return (
                    <Typography key={item.id} sx={AppointmentStyles().summaryDataLabel}>
                      {renderSlot(item?.timeSlots?.start)} - {renderSlot(item?.timeSlots?.end)}
                    </Typography>
                  );
                }
                return null;
              })}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].LOCATION}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {location?.name ? location.name : location?.locationName}
            </Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].PRACTITIONER}</Typography>
            {services?.length &&
              services.map((item) => {
                if (item) {
                  return (
                    <Typography key={item.id} sx={AppointmentStyles().summaryDataLabel}>
                      {item?.selectedPractitioner?.name}
                    </Typography>
                  );
                }
                return null;
              })}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].SERVICES}</Typography>
            {services?.length &&
              services.map((item) => {
                if (item) {
                  return (
                    <Box sx={{ display: "flex", gap: "6px" }} key={item.id}>
                      <Typography sx={AppointmentStyles().summarySubTitle}>
                        {item?.selectedPractitioner?.name}
                      </Typography>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>{item?.name}</Typography>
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
