import React, { useEffect, useState } from "react";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import { first as _first, isEmpty as _isEmpty } from "lodash";
import { practionerServices } from "@redux/slices/appointmentSlice";
import Backdrop from "@components/loader";
import { getGroupIconURL } from "@utils/appointment";
import ServicesTreeView from "./servicesTreeView";
import ServiceStyles from "@pages/services/ServicesStyleConstants";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import { getServiceBasedOnId } from "@utils/appointment";
import { showSnackBar } from "@redux/slices/global";

function EditServices({
  appointmentDetails,
  control,
  practitionerData,
  selectedService,
  setSelectedServiceData,
  setExpanded,
  expanded,
  isServiceOrAddonAvailableInPackages,
  setValue
}) {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const servicesByLocation = useSelector((state) => state.appointment.data?.servicesResponse);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && !_isEmpty(practitionerData)) {
      const payload = {
        startDateTime:
          appointmentDetails?.appointmentDate &&
          moment(appointmentDetails?.appointmentDate).format(
            DATE_CONFIG.YEAR_DATE_FORMAT + " " + DATE_CONFIG.HOUR_MINUTE
          ),
        employeeId: practitionerData?.id,
        locationId: appointmentDetails?.locationId,
        eventInstanceId: appointmentDetails?.appointmentId, // appointment id
        eventId: "", // service id
        isAddon: false
      };
      setIsLoading(true);
      dispatch(practionerServices(payload))
        .unwrap()
        .then(() => {
          setIsLoading(false);
        })
        .catch((err) => {
          setIsLoading(false);
          dispatch(
            showSnackBar({
              open: true,
              message: err?.message,
              type: "error"
            })
          );
        });
    }
  }, [appointmentDetails, practitionerData]);

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && servicesByLocation?.length && !selectedService) {
      setValue(
        "service",
        getServiceBasedOnId(servicesByLocation, Number(appointmentDetails?.customer?.serviceDetail?.id))?.eventTypeId
      );
    }
  }, [selectedService, appointmentDetails, servicesByLocation]);

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && servicesByLocation?.length) {
      const defaultGroup = servicesByLocation?.find(
        (e) => e.serviceGroupId === appointmentDetails?.customer?.serviceDetail?.serviceGroupId
      )?.serviceGroupId;

      setSelectedGroupId(defaultGroup || _first(servicesByLocation)?.serviceGroupId);
    } else {
      setSelectedGroupId(null);
    }
  }, [appointmentDetails, servicesByLocation]);

  useEffect(() => {
    if (selectedGroupId && servicesByLocation?.length) {
      const ServicesByServiceGroupId = servicesByLocation.find((e) => e?.serviceGroupId === selectedGroupId);

      setSelectedServiceGroupData(ServicesByServiceGroupId);
    } else {
      setSelectedServiceGroupData(null);
    }
  }, [selectedGroupId, servicesByLocation]);

  const getGroupData = (id) => {
    if (id !== selectedGroupId) {
      setSelectedGroupId(id);
      setSelectedServiceGroupData(null);
    }
  };
  return (
    <>
      {isLoading ? (
        <Backdrop open={isLoading} />
      ) : (
        (servicesByLocation?.length > 0 && (
          <>
            <Tabs value={false} variant="scrollable" sx={AppointmentStyles().practitionerTabs}>
              {servicesByLocation?.length &&
                servicesByLocation?.map((serviceGrp) => {
                  const IconURL = getGroupIconURL(serviceGrp?.iconURL ? serviceGrp.iconURL : "");
                  return (
                    <Tab
                      onClick={() => {
                        getGroupData(serviceGrp?.serviceGroupId);
                      }}
                      sx={
                        selectedGroupId === serviceGrp?.serviceGroupId
                          ? ServiceStyles().activeServiceGroupAppointment
                          : ServiceStyles().deactiveServiceGroupAppointment
                      }
                      icon={
                        <Box sx={AppointmentStyles().tabsButton}>
                          {IconURL && <img src={IconURL} alt="no-icon" style={{ marginLeft: "15px" }} />}
                          <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                            {serviceGrp?.serviceGroupName}
                          </Typography>
                        </Box>
                      }
                      key={serviceGrp?.serviceGroupId}
                    ></Tab>
                  );
                })}
            </Tabs>
            {selectedServiceGroupData && !_isEmpty(selectedServiceGroupData) && (
              <Box mt={2}>
                <ServicesTreeView
                  servicesByLocation={servicesByLocation}
                  selectedService={selectedService}
                  control={control}
                  treeData={selectedServiceGroupData?.services}
                  expanded={expanded}
                  setExpanded={setExpanded}
                  selectedGroupId={selectedGroupId}
                  serviceGroupName={selectedServiceGroupData?.serviceGroupName}
                  setSelectedServiceData={setSelectedServiceData}
                  isServiceOrAddonAvailableInPackages={isServiceOrAddonAvailableInPackages}
                />
              </Box>
            )}
          </>
        )) || (
          <Typography variant="body2" sx={{ padding: "0 26px" }}>
            {locales[language].GROUPS_NOT_AVAILABLES}
          </Typography>
        )
      )}
    </>
  );
}

export default EditServices;
