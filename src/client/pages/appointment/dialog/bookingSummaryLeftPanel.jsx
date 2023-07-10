import React from "react";
import { Avatar, Box, Divider, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import AppointmentStyles from "../AppointmentStyleConstants";
import { getDateTime } from "@utils/date";
import { locales } from "@translations";

const BookingSummaryLeftPanel = ({ bookingSummaryData }) => {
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
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].DATE}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {getDateTime(bookingSummaryData?.appointmentDate, false)}
            </Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].RECURRING_EVENT}</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>03/18/2023</Typography>
            <Typography sx={AppointmentStyles().summarySubTitle}>Every Monday & Friday</Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>{locales[language].TIME}</Typography>
            {services.length &&
              services.map((item) => {
                if (item) {
                  return (
                    <Typography key={item.id} sx={AppointmentStyles().summaryDataLabel}>
                      {item?.timeSlots?.start} - {item?.timeSlots?.end}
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
