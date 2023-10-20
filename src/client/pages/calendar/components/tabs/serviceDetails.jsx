import React, { useEffect, useRef, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { DATE_CONFIG, TIME_FORMAT, APT_DETAILS } from "@config/app-config";

import CalendarStyles from "../../calendarStyleConstants";
import { getSumOfDuration, getSelectedServicePackage, getAddOnsPackageData } from "@utils/appointment";
import { locales } from "@translations";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import _, { first as _first, isEmpty } from "lodash";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import Backdrop from "@components/loader";

export default function ServiceDetails({
  service,
  cancelledReason,
  cancellationRemark,
  locationId,
  clientId,
  timeZone,
  servicePackageData
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const isSkipCancelFirstRun = useRef(true);
  const [selectedPackageData, setSelectedPackageData] = useState({});
  const [isLoading, setLoading] = useState(false);
  const [addOnsPackageData, setAddOnsPackageData] = useState([]);

  useEffect(() => {
    if (servicePackageData && servicePackageData.length > 0) {
      setSelectedPackageData(getSelectedServicePackage(servicePackageData, service));
      setAddOnsPackageData(getAddOnsPackageData(servicePackageData, service));
    }
  }, [servicePackageData]);
  return !isLoading ? (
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
            <Typography variant="subtitle2" sx={{ ...CalendarStyles().profileData, ...CalendarStyles().textCaptilize }}>
              {`${service?.totalDuration ? Number(service?.totalDuration || 0) : 0} ${TIME_FORMAT.MIN}`}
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
                moment(_first(service?.practitioner?.timeSlots)?.start).format(
                  `${DATE_CONFIG.DATE_DAY_FORMAT} ${DATE_CONFIG.DATE_FORMAT}`
                )}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {moment(_first(service?.practitioner?.timeSlots)?.start).format(TIME_FORMAT.TIME) + " - "}
              {moment(_first(service?.practitioner?.timeSlots)?.end).format(TIME_FORMAT.TIME)}
            </Typography>
            <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
              {timeZone || ""}
            </Typography>
          </Box>
        </Grid>
        {selectedPackageData?.quantity && selectedPackageData?.servicePackageName && (
          <Grid item lg={12} md={12}>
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
            {addOnsPackageData && addOnsPackageData.length > 0 && (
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
                      <>
                        <Box sx={({ ...CalendarStyles().dateAndTimeText }, { display: "flex", paddingLeft: "25px" })}>
                          <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                            {`1/${item?.addOnQuantity} [${item?.addOnName}]
                    ${locales[language].INVENTORY_COUTN_MSG}`}
                          </Typography>
                        </Box>
                      </>
                    )
                  );
                })}
              </>
            )}
          </Grid>
        )}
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
        {!isEmpty(cancellationRemark) && (
          <Grid item lg={4} md={4}>
            <Box sx={CalendarStyles().emailDataContainer}>
              <Box sx={CalendarStyles().dateAndTimeText}>
                <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                  {locales[language].CANCEL_NOTE}
                </Typography>
              </Box>
              <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                {cancellationRemark}
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
}
