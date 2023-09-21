import { Box, Divider, Grid, Typography } from "@mui/material";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

import CalendarStyles from "../../calendarStyleConstants";
import React from "react";
import { getSumOfDuration } from "@utils/appointment";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import _, { first as _first, isEmpty } from "lodash";

export default function ServiceDetails({ service, cancelledReason }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  return (
    <>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].ADD_ONS}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {service?.addons?.length > 0 ? service?.addons?.map((addOn) => addOn?.name)?.join(", ") : ""}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].TOTAL_DURATION}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {`${service?.totalDuration ? Number(service?.totalDuration || 0) : 0} ${TIME_FORMAT.MIN}`}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].ADD_ONS} {locales[language].ADD_ON_DURATION}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {service?.addons?.length && service?.addons ? getSumOfDuration(service?.addons) : "0"} {TIME_FORMAT.MIN}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().profileDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].PRACTITIONER}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {service?.practitioner?.name}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
              {locales[language].SERVICE_LOCATION}
            </Typography>
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {service?.serviceLocation}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={4} md={4}>
          <Box sx={CalendarStyles().emailDataContainer}>
            <Box sx={CalendarStyles().dateAndTimeText}>
              <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                {locales[language].DATE_TIME}
              </Typography>
            </Box>

            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {_first(service?.practitioner?.timeSlots)?.start &&
                moment(_first(service?.practitioner?.timeSlots)?.start).format(
                  `${DATE_CONFIG.DATE_DAY_FORMAT} ${DATE_CONFIG.DATE_FORMAT}`
                )}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {moment(_first(service?.practitioner?.timeSlots)?.start).format(TIME_FORMAT.TIME) + " - "}
              {moment(_first(service?.practitioner?.timeSlots)?.end).format(TIME_FORMAT.TIME)}
            </Typography>
          </Box>
        </Grid>
        {!isEmpty(cancelledReason) && (
          <Grid item lg={4} md={4}>
            <Box sx={CalendarStyles().emailDataContainer}>
              <Box sx={CalendarStyles().dateAndTimeText}>
                <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                  {locales[language].CANCEL_REASON}
                </Typography>
              </Box>
              <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                {cancelledReason}
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </>
  );
}
