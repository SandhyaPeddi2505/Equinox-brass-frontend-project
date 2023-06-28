import React from "react";
import AppointmentStyles from "../AppointmentStyleConstants";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import { getGroupIconURL } from "@utils/appointment";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServiceStyles from "../../services/ServicesStyleConstants";

function AvailabilityTabs({ getGroupData, serviceGroups, selectedCriteria }) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <Box sx={AppointmentStyles().practitionerTabsBox}>
      <Tabs
        value={false}
        variant="scrollable"
        aria-label="visible arrows tabs example"
        sx={AppointmentStyles().practitionerTabs}
      >
        {serviceGroups?.length === 0 ? (
          <Typography variant="body2" sx={{ padding: "0 26px" }}>
            {locales[language].GROUPS_NOT_AVAILABLES}
          </Typography>
        ) : (
          serviceGroups?.length &&
          serviceGroups?.map((serviceGrp) => {
            const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");

            return (
              <>
                <Tab
                  onClick={() => {
                    getGroupData(serviceGrp.serviceGroupId);
                  }}
                  sx={
                    selectedCriteria.groupId === serviceGrp.serviceGroupId
                      ? ServiceStyles().activeServiceGroup
                      : ServiceStyles().deactiveServiceGroup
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
                <br />
                <br />
                <br />
                <Box>
                  <Tabs
                    value={false}
                    variant="scrollable"
                    aria-label="visible arrows tabs example"
                    sx={AppointmentStyles().availabiltyTabs}
                  >
                    {serviceGrp?.services?.length === 0 ? (
                      <Typography variant="body2" sx={{ padding: "0 26px" }}>
                        {locales[language].GROUPS_NOT_AVAILABLES}
                      </Typography>
                    ) : (
                      serviceGrp?.services?.length &&
                      serviceGrp?.services?.map((eachService) => {
                        return (
                          <Tab
                            onClick={() => {
                              getGroupData(serviceGrp.serviceGroupId, eachService.serviceId);
                            }}
                            sx={
                              selectedCriteria.serviceId === eachService.serviceId
                                ? AppointmentStyles().activeTabGroup
                                : AppointmentStyles().deactiveTabGroup
                            }
                            icon={
                              <Box sx={AppointmentStyles().subTabsButton}>
                                <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                                  {eachService.serviceName}
                                </Typography>
                              </Box>
                            }
                            key={eachService.serviceId}
                          ></Tab>
                        );
                      })
                    )}
                  </Tabs>
                </Box>
              </>
            );
          })
        )}
      </Tabs>
    </Box>
  );
}

export default AvailabilityTabs;
