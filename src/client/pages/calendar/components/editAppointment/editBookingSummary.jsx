import { Box, Divider, Grid, Typography } from "@mui/material";
import React from "react";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import InfoIcon from "@assets/images/svg/info-icon.svg";
import { Close, KeyboardArrowDown } from "@mui/icons-material";
import CalendarStyles from "@pages/calendar/calendarStyleConstants";

export default function EditBookingSummary({ selectedServiceData }) {
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item lg={12} sx={CalendarStyles().editBookingGreyText}>
          Description
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingGreyText}>
          Name
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingInfoText}>
          Tax(%)
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingInfoText}>
          Rate
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={8}>
          <Box sx={{ display: "flex" }}>
            <Typography sx={CalendarStyles().editBookingBoldText}>Microdermabrasion Face</Typography>
            <img style={CalendarStyles().servicePackageIcon} src={ServicePackagesIcon} />
          </Box>
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          5%
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          $200.00
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
          <Close />
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingGreyText}>
          ADD ON Oxygen Therapy
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          4%
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          $100.00
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
          <Close />
        </Grid>
        <Grid item lg={12}>
          <Box sx={{ display: "flex" }}>
            <img style={{ marginRight: "12px" }} src={InfoIcon} />
            <Typography sx={CalendarStyles().editBookingInfoLine}>
              1 service is selected from package from regular thus payment will be carried out for regular only.
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={12}>
          <Grid item lg={12}>
            <Divider></Divider>
          </Grid>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingDataLabel}>
          Sub total
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingDigitStyle}>
          $300.00
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={12}>
          <Grid item lg={12}>
            <Divider></Divider>
          </Grid>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingDataLabel}>
          Tax
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingDigitStyle}>
          $14.00
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}></Grid>
        <Grid item lg={12}>
          <Divider></Divider>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
          Gratuity
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingInfoText}>
          (20%)
        </Grid>
        <Grid item lg={1.5} sx={CalendarStyles().editBookingDigitStyle}>
          $62.80
        </Grid>
        <Grid item lg={1} sx={CalendarStyles().editBookingTextEnd}>
          <KeyboardArrowDown />
        </Grid>
        <Grid item lg={12}>
          <Divider></Divider>
        </Grid>
        <Grid item lg={8} sx={CalendarStyles().editBookingBoldText}>
          Grand Total
        </Grid>
        <Grid item lg={3} sx={CalendarStyles().editBookingGrandTotalValue}>
          $376.80
        </Grid>
        <Grid item lg={1}></Grid>
      </Grid>
    </Box>
  );
}
