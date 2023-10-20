import React, { useEffect, useRef, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { DATE_CONFIG, TIME_FORMAT, APT_DETAILS } from "@config/app-config";

import CalendarStyles from "../../calendarStyleConstants";
import { getSumOfDuration } from "@utils/appointment";
import { locales } from "@translations";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import _, { first as _first, isEmpty } from "lodash";
import { getServicePackagesByLocationAndClientIds } from "@redux/slices/servicePackage.slice";
import { showSnackBar } from "@redux/slices/global";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import Backdrop from "@components/loader";

export default function ServiceDetails({
  service,
  cancelledReason,
  cancellationRemark,
  locationId,
  clientId,
  timeZone
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const isSkipCancelFirstRun = useRef(true);
  const [selectedPackageData, setSelectedPackageData] = useState({});
  const [isLoading, setLoading] = useState(false);
  const [servicePackageData, setServicePackageData] = useState([]);
  const [addOnsPackageData, setAddOnsPackageData] = useState([]);

  useEffect(() => {
    if (isSkipCancelFirstRun.current) {
      isSkipCancelFirstRun.current = false;
      return;
    }
    if (locationId && clientId) {
      setLoading(true);
      dispatch(getServicePackagesByLocationAndClientIds({ clientId, locationId }))
        .unwrap()
        .then((res) => {
          if (res?.data?.length > 0) {
            const selectedPackageData = _first(
              res.data.filter((servicePackage) => _first(servicePackage?.services)?.eventCode === service?.eventCode)
            );
            setServicePackageData(res?.data);
            setSelectedPackageData(selectedPackageData);
            if (service?.addons && service?.addons?.length > 0) {
              const addonsData = [];
              service?.addons?.map((item) => {
                const addOnFilteredData = res?.data?.filter(
                  (servicePackage) => _first(servicePackage?.services)?.eventCode === item?.eventCode
                );
                if (addOnFilteredData && addOnFilteredData?.length > 0) {
                  addonsData.push({
                    addOnQuantity: _first(addOnFilteredData)?.quantity,
                    addOnName: item?.name
                  });
                }
              });
              setAddOnsPackageData(addonsData);
            }
          }
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          dispatch(
            showSnackBar({
              open: true,
              message: err.message,
              type: "error"
            })
          );
        });
    }
  }, []);

  const countServicesByEventCode = (targetEventCode, type) => {
    let serviceCount = 0;
    let totalQuantity = 0;
    for (const item of servicePackageData) {
      for (const service of item.services) {
        if (type === APT_DETAILS.SERVICE && service.eventCode === targetEventCode) {
          serviceCount++;
        }
        if (type === APT_DETAILS.TOTAL_COUNT && service.eventCode === targetEventCode) {
          totalQuantity += item.quantity;
        }
      }
    }
    return { serviceCount, totalQuantity };
  };

  const addOns = service?.addons?.map((item) => item.eventCode);

  function countMatchingAddOnData() {
    let count = 0;
    for (const item of servicePackageData) {
      if (item?.services?.some((service) => addOns?.includes(service?.eventCode))) {
        count++;
      }
    }
    return count;
  }
  const addOnsCount =
    countMatchingAddOnData(addOns) > 1
      ? countMatchingAddOnData(addOns) + " " + locales[language].SELECTED_ADDONS
      : countMatchingAddOnData(addOns) + " " + locales[language].SELECTED_ADDON;

  const serviceLength = countServicesByEventCode(service?.eventCode, APT_DETAILS.SERVICE)?.serviceCount;
  const serviceCount =
    serviceLength > 1
      ? serviceLength + " " + locales[language].SERVICES_AND
      : serviceLength + " " + locales[language].SERVICE_AND;
  const isAppointmentInPast =
    _first(service?.practitioner?.timeSlots)?.start &&
    moment(_first(service?.practitioner?.timeSlots)?.start).isBefore(moment());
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
        {!isAppointmentInPast && selectedPackageData?.quantity && selectedPackageData?.servicePackageName && (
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
