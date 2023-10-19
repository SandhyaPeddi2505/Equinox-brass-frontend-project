import React, { useEffect, useState } from "react";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { locales } from "@translations";
import RescheduleStyles from "@pages/appointment/dialog/rescheduleAppointment/RescheduleStyles";
import { useDispatch, useSelector } from "react-redux";
import { first as _first, isEmpty as _isEmpty } from "lodash";
import { fetchServicesByLocationIdAndTrainer } from "@redux/slices/appointmentSlice";
import Backdrop from "@components/loader";
import { getGroupIconURL } from "@utils/appointment";
import ServicesTreeView from "./servicesTreeView";
import ServiceStyles from "@pages/services/ServicesStyleConstants";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { getServiceBasedOnId } from "../../../../utils/appointment";

function EditServices({
  appointmentDetails,
  control,
  practitionerData,
  selectedService,
  setSelectedServiceData,
  setExpanded,
  expanded
}) {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const servicesByLocation = useSelector((state) => state.appointment?.data?.data);
  const isServiceGroupsLoading = useSelector((state) => state.appointment.loading);

  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && !_isEmpty(practitionerData)) {
      const payload = { locationId: appointmentDetails?.locationId, trainerId: practitionerData?.id };

      dispatch(fetchServicesByLocationIdAndTrainer(payload));
    }
  }, [appointmentDetails, practitionerData]);

  useEffect(() => {
    if (!_isEmpty(appointmentDetails) && servicesByLocation?.length) {
      const defaultGroup = servicesByLocation?.find(
        (e) => e.serviceGroupId === appointmentDetails?.customer?.serviceDetail?.serviceGroupId
      )?.serviceGroupId;
      setSelectedGroupId(defaultGroup || _first(servicesByLocation)?.serviceGroupId);
    } else {
      setSelectedGroupId(null);
    }
  }, [servicesByLocation, appointmentDetails]);

  useEffect(() => {
    if (selectedGroupId && servicesByLocation?.length) {
      const ServicesByServiceGroupId = servicesByLocation.find((e) => e.serviceGroupId === selectedGroupId);
      if (!_isEmpty(appointmentDetails)) {
        setSelectedServiceData(
          getServiceBasedOnId(servicesByLocation, Number(appointmentDetails?.customer?.serviceDetail?.id))
        );
      }
      setSelectedServiceGroupData(ServicesByServiceGroupId);
    } else {
      setSelectedServiceGroupData(null);
    }
  }, [servicesByLocation, selectedGroupId, appointmentDetails]);

  const getGroupData = (id) => {
    if (id !== selectedGroupId) {
      setSelectedGroupId(id);
      setSelectedServiceGroupData(null);
    }
  };
  return (
    <>
      {isServiceGroupsLoading ? (
        <Backdrop open={isServiceGroupsLoading} />
      ) : (
        (servicesByLocation?.length > 0 && (
          <>
            <Typography mb={1} sx={RescheduleStyles().appointmentsRemaining}>
              {locales[language].SERVICES_AVAILABLE} : {practitionerData?.name}
            </Typography>
            <Tabs value={false} variant="scrollable" sx={AppointmentStyles().practitionerTabs}>
              {servicesByLocation?.length &&
                servicesByLocation?.map((serviceGrp) => {
                  const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");
                  return (
                    <Tab
                      onClick={() => {
                        getGroupData(serviceGrp.serviceGroupId);
                      }}
                      sx={
                        selectedGroupId === serviceGrp.serviceGroupId
                          ? ServiceStyles().activeServiceGroupAppointment
                          : ServiceStyles().deactiveServiceGroupAppointment
                      }
                      icon={
                        <Box sx={AppointmentStyles().tabsButton}>
                          {IconURL && <img src={IconURL} alt="no-icon" style={{ marginLeft: "15px" }} />}
                          <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                            {serviceGrp.serviceGroupName}
                          </Typography>
                        </Box>
                      }
                      key={serviceGrp.serviceGroupId}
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
