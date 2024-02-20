import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { TIME_FORMAT } from "@config/app-config";

import CalendarStyles from "../../calendarStyleConstants";
import { getSumOfDuration, getSelectedServicePackage, getAddOnsPackageData } from "@utils/appointment";
import { locales } from "@translations";
import moment from "moment";
import { useSelector } from "react-redux";
import { first as _first } from "lodash";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import { getTimeZoneAbbreviation, getDayDateFormatByCountry, getDateFormatByCountry } from "@utils/date";
import PropTypes from "prop-types";
import { getSelectedCountryCode } from "@utils/common";

function ServiceDetails({ service, timeZone, servicePackageData, countryCode, bookedBy }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedPackageData, setSelectedPackageData] = useState({});
  const [addOnsPackageData, setAddOnsPackageData] = useState([]);
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  useEffect(() => {
    if (servicePackageData && servicePackageData.length > 0) {
      setSelectedPackageData(getSelectedServicePackage(servicePackageData, service, countryCode));
      setAddOnsPackageData(getAddOnsPackageData(servicePackageData, service, countryCode));
    }
  }, [servicePackageData]);

  const appointmentStartDateTime = _first(service?.practitioner?.timeSlots)?.start;
  const isAppointmentInPast = appointmentStartDateTime && moment(appointmentStartDateTime).isBefore(moment());

  return (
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
            {locales[language].DURATION}
          </Typography>
          <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
            {`${service?.totalDuration ? Number(service?.totalDuration || 0) - Number(service?.cleanupTime || 0) : 0} ${
              TIME_FORMAT.MIN
            }`}
          </Typography>
        </Box>
      </Grid>
      <Grid item lg={4} md={4}>
        <Box sx={CalendarStyles().emailDataContainer}>
          <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
            {locales[language].CLEANUP_TIME}
          </Typography>
          <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
            {service?.cleanupTime ? `${service?.cleanupTime} Min` : "0 Min"}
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
              getDayDateFormatByCountry(_first(service?.practitioner?.timeSlots)?.start, dateFormat)}
          </Typography>
          <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
            {moment(_first(service?.practitioner?.timeSlots)?.start).format(TIME_FORMAT.TIME) + " - "}
            {moment(_first(service?.practitioner?.timeSlots)?.end).format(TIME_FORMAT.TIME)}
          </Typography>
          <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
            {getTimeZoneAbbreviation(timeZone) || ""}
          </Typography>
        </Box>
      </Grid>
      {bookedBy && <Grid item lg={4} md={4}>
        <Box sx={CalendarStyles().emailDataContainer}>
          <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
            {locales[language].BOOKED_BY}
          </Typography>
          <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
            {bookedBy}
          </Typography>
        </Box>
      </Grid>}
      <Grid item lg={12} md={12}>
        {!isAppointmentInPast && selectedPackageData?.quantity && selectedPackageData?.servicePackageName && (
          <>
            <Box sx={({ ...CalendarStyles().dateAndTimeText }, { display: "flex" })}>
              <img src={ServicePackagesIcon} style={{ marginRight: "8px" }} />
              <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                {locales[language].SERVICES}
              </Typography>
            </Box>
            <Box sx={({ ...CalendarStyles().dateAndTimeText }, { display: "flex", paddingLeft: "25px" })}>
              <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                {`1/${selectedPackageData?.quantity} [${selectedPackageData?.servicePackageName}] 
                ${locales[language].INVENTORY_COUTN_MSG}`}
              </Typography>
            </Box>
          </>
        )}
        {!isAppointmentInPast && addOnsPackageData && addOnsPackageData.length > 0 && (
          <>
            <Box sx={({ ...CalendarStyles().dateAndTimeText }, { display: "flex" })}>
              <img src={ServicePackagesIcon} style={{ marginRight: "8px" }} />
              <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                {locales[language].ADDONS}
              </Typography>
            </Box>
            {addOnsPackageData.map((item) => {
              return (
                item.addOnQuantity && (
                  <Box sx={({ ...CalendarStyles().dateAndTimeText }, { display: "flex", paddingLeft: "25px" })}>
                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                      {`1/${item?.addOnQuantity} [${item?.addOnName}]
                    ${locales[language].INVENTORY_COUTN_MSG}`}
                    </Typography>
                  </Box>
                )
              );
            })}
          </>
        )}
      </Grid>
    </Grid>
  );
}
ServiceDetails.propTypes = {
  service: PropTypes.object.isRequired,
  servicePackageData: PropTypes.array.isRequired,
  timeZone: PropTypes.string,
  countryCode: PropTypes.string.isRequired
};
export default ServiceDetails;
