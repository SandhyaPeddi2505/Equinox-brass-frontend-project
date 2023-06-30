import React from "react";
import { Avatar, Box, Divider, Grid, Typography } from "@mui/material";

import AppointmentStyles from "../AppointmentStyleConstants";
import { getDateTime } from "@utils/date";

const BookingSummaryLeftPanel = ({ bookingSummaryData }) => {
  console.log(bookingSummaryData);
  return (
    <>
      <Grid item lg={3} md={3} spacing={4}>
        <Box sx={AppointmentStyles().profileSummaryBox}>
          <Box sx={{ display: "flex", marginBottom: "24px" }}>
            <Avatar />
            <Box sx={{ marginLeft: "12px" }}>
              <Typography sx={AppointmentStyles().profileName}>
                {bookingSummaryData?.customerDetails?.firstName}
              </Typography>
              <Typography sx={AppointmentStyles().summarySubTitle}>
                {" "}
                Member ID -{bookingSummaryData?.customerDetails?.customerId || ""}
              </Typography>
            </Box>
          </Box>
          <Divider sx={{ marginBottom: "28px" }} />
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>Date</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {/* {bookingSummaryData?.appointmentDate.toString()} */}
              {getDateTime(bookingSummaryData?.appointmentDate, false)}
            </Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>Recurring event</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>03/18/2023</Typography>
            <Typography sx={AppointmentStyles().summarySubTitle}>Every Monday & Friday</Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>Time</Typography>
            {bookingSummaryData &&
              bookingSummaryData.services?.map((item, index) => {
                if (item) {
                  return (
                    <Typography key={index} sx={AppointmentStyles().summaryDataLabel}>
                      {item?.timeSlots?.start} - {item?.timeSlots?.end}
                    </Typography>
                  );
                }
                return null;
              })}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>Location</Typography>
            <Typography sx={AppointmentStyles().summaryDataLabel}>
              {bookingSummaryData.location?.name
                ? bookingSummaryData?.location.name
                : bookingSummaryData?.location.locationName}
            </Typography>
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>Practitioner</Typography>
            {bookingSummaryData &&
              bookingSummaryData.services?.map((item, index) => {
                if (item) {
                  return (
                    <Typography key={index} sx={AppointmentStyles().summaryDataLabel}>
                      {item?.practitioner?.name}
                    </Typography>
                  );
                }
                return null;
              })}
          </Box>
          <Box sx={{ marginBottom: "28px" }}>
            <Typography sx={AppointmentStyles().summarySubTitle}>Services</Typography>
            {bookingSummaryData &&
              bookingSummaryData.services?.map((item, index) => {
                if (item) {
                  return (
                    <Box sx={{ display: "flex", gap: "6px" }} key={item}>
                      <Typography sx={AppointmentStyles().summarySubTitle}>{item.practitioner.name}</Typography>
                      <Typography sx={AppointmentStyles().summaryDataLabel}>{item.serviceName}</Typography>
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
