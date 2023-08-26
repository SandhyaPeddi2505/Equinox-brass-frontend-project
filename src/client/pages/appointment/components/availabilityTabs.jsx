import React,{useEffect} from "react";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { getGroupIconURL, getFullServiceName } from "@utils/appointment";
import { locales } from "@translations";
import ServiceStyles from "@pages/services/ServicesStyleConstants";
import { first as _first } from "lodash";
import {
  setEventRecurringState,
} from "@redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";
function AvailabilityTabs({ getGroupData, serviceSelectionGroupedList, selectedCriteria }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const selectedServiceGroup =
    serviceSelectionGroupedList?.length &&
    serviceSelectionGroupedList.find((e) => e.serviceGroupId === selectedCriteria.groupId);
  useEffect(()=>{
    dispatch(setEventRecurringState({ state: true, data: false }));
  },[])
  return (
    <Box sx={AppointmentStyles().practitionerTabsBox}>
      <Tabs value={false} variant="scrollable" sx={AppointmentStyles().practitionerTabs}>
        {serviceSelectionGroupedList?.length === 0 ? (
          <Typography variant="body2" sx={{ padding: "0 26px" }}>
            {locales[language].GROUPS_NOT_AVAILABLES}
          </Typography>
        ) : (
          serviceSelectionGroupedList?.length &&
          serviceSelectionGroupedList?.map((serviceGrp) => {
            const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");
            return (
              <>
                <Tab
                  onClick={() => {
                    getGroupData(
                      serviceGrp.serviceGroupId,
                      serviceGrp.services?.length && _first(serviceGrp.services)?.id
                    );
                  }}
                  sx={
                    selectedCriteria.groupId === serviceGrp.serviceGroupId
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
              </>
            );
          })
        )}
      </Tabs>
      <Box>
        <Tabs value={false} variant="scrollable" sx={AppointmentStyles().availabiltyTabs}>
          {selectedServiceGroup?.services?.length
            ? selectedServiceGroup.services.map((eachService) => {
                if (eachService.trainerPref) {
                  return (
                    <Tab
                      onClick={() => {
                        getGroupData(selectedServiceGroup.serviceGroupId, eachService.id);
                      }}
                      sx={
                        selectedCriteria.serviceId === eachService.id
                          ? AppointmentStyles().activeTabGroup
                          : AppointmentStyles().deactiveTabGroup
                      }
                      icon={
                        <Box sx={AppointmentStyles().subTabsButton}>
                          <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                            {getFullServiceName(eachService)}
                          </Typography>
                        </Box>
                      }
                      key={eachService.id}
                    ></Tab>
                  );
                }
              })
            : ""}
        </Tabs>
      </Box>
    </Box>
  );
}

export default AvailabilityTabs;
