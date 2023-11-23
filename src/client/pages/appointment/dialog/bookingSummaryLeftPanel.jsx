import React from "react";
import { Avatar, Box, Divider, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import { getDateFormatByCountry } from "@utils/date";
import { renderSlot, getFullServiceName } from "@utils/appointment";
import { renderRecurringText } from "@utils/recurringAppointment";
import { locales } from "@translations";
import { get, find as _find } from "lodash";
import { getSelectedCountryCode } from "@utils/common";
const moment = require("moment");
const BookingSummaryLeftPanel = ({ bookingSummaryData, recurringDetails, serviceSelection }) => {
  const { location, services, customerDetails } = bookingSummaryData;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  // sorting timeSlots in asc order
  const sortedServices = [...services];

  sortedServices.sort((a, b) => {
    const startTimeA = a.timeSlots.start;
    const startTimeB = b.timeSlots.start;
    if (startTimeA < startTimeB) return -1;
    if (startTimeA > startTimeB) return 1;
    return 0;
  });

  return (
    <>
      <Grid item lg={3} md={3} sx={{ borderRight: "0.50px #8C71DF solid" }}>
        <Box sx={AppointmentStyles().profileSummaryBox}>
          <Box sx={{ display: "flex", marginBottom: "24px" }}>
            <Avatar />
            <Box sx={{ marginLeft: "12px" }}>
              <Typography sx={AppointmentStyles().profileName}>
                {customerDetails?.firstName} {customerDetails?.lastName}
              </Typography>
              <Typography sx={AppointmentStyles().summarySubTitle}>
                {" "}
                {locales[language].MEMBER_ID} -{customerDetails?.externalId || ""}
              </Typography>
            </Box>
          </Box>
          <Divider sx={{ marginBottom: "28px" }} />
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].CREATION_DATE}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>{moment(new Date()).format(dateFormat)}</Typography>
          </Box>
          {recurringDetails?.length ? (
            <Box sx={{ marginBottom: "28px" }}>
              <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RECURRING_EVENT}</Typography>
              {recurringDetails.map((item, index) => {
                const selections = item?.recurring?.recurring_type_selections;
                const service =
                  serviceSelection?.length > 0 && _find(serviceSelection, (service) => service?.id === item.serviceId);

                if (service) {
                  return (
                    <Box sx={{ marginTop: index > 0 ? "10px" : "0px" }} key={item.serviceId}>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>{getFullServiceName(service)}</Typography>{" "}
                      <Typography sx={AppointmentStyles().summarySubTitle}>
                        {locales[language].OCCURS} {locales[language].EVERY}{" "}
                        {selections &&
                          Object.keys(selections)?.length &&
                          renderRecurringText(
                            selections,
                            item?.recurring?.recurring_type,
                            item?.recurring?.recurring_frequency,
                            language
                          )}{" "}
                        {locales[language].STARTING}{" "}
                      </Typography>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>
                        {moment(item.recurring.start).format(dateFormat)} {locales[language].TO}{" "}
                        {moment(item.recurring.end).format(dateFormat)}{" "}
                      </Typography>
                    </Box>
                  );
                }
                return null;
              })}
            </Box>
          ) : (
            ""
          )}
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>
              {locales[language].APPOINTMENT_DATE_AND_TIME}
            </Typography>

            {sortedServices.length
              ? sortedServices.map((item) => {
                  if (item) {
                    const displayText = sortedServices.length > 1 ? getFullServiceName(item) + " : " : "";
                    const recurringService = _find(recurringDetails, (service) => service?.serviceId === item.id);

                    return (
                      <div key={item.id}>
                        <Box sx={{ paddingTop: "5px" }}>
                          <Typography sx={AppointmentStyles().summaryDataLabel}>{displayText}</Typography>
                          <Typography sx={AppointmentStyles().summaryDataLabel}>
                            {recurringService
                              ? moment(recurringService.recurring?.start).format(dateFormat)
                              : moment(bookingSummaryData?.appointmentDate).format(dateFormat)}
                          </Typography>
                          <Typography sx={AppointmentStyles().summaryDataLabel}>
                            {renderSlot(item?.timeSlots?.start)} - {renderSlot(item?.timeSlots?.end)}
                          </Typography>
                        </Box>
                      </div>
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
            <Typography sx={AppointmentStyles().summarySubTitle}>
              {services?.length > 1
                ? locales[language].PRACTITIONERS_AND_SERVICES
                : locales[language].PRACTITIONER_AND_SERVICE}{" "}
            </Typography>
            {services?.length
              ? services.map((item) => {
                  if (item) {
                    return (
                      <Box sx={{ display: "flex", gap: "6px" }} key={item.id}>
                        <Typography sx={AppointmentStyles().summarySubTitle}>
                          {get(item, "selectedPractitioner.name", "").split(" ")[0]}
                        </Typography>
                        <Typography sx={AppointmentStyles().summaryDataLabel}>{getFullServiceName(item)}</Typography>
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
                        {get(item, "addOns[0].name", "")} {item?.addOns?.length > 1 ? remainingCount : ""}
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
