import React from "react";
import { Grid, Box, Typography, Tab, Tabs } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import ServiceStyles from "../../../../services/ServicesStyleConstants";
import AppointmentStyles from "../../../../appointment/AppointmentStyleConstants";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { getGroupIconURL } from "@utils/appointment";
import ServicesTreeView from "../../../../appointment/components/servicesTreeView";

const ServicesTab = ({
  selectedGroupId,
  setSelectedGroupId,
  setServiceSelection,
  serviceSelection,
  serviceGroupsData,
  selectedServiceGroupData,
  setSelectedServiceGroupData,
  handleServiceGroup
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  // console.log(selectedServiceGroupData);
  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={CalendarStyles().boxContentStyle}>
            <Box sx={CalendarStyles().boxContentChildStyle}>
              <Typography sx={CalendarStyles().profileTypography}>{locales[language].SERVICES}</Typography>
              <Typography variant="caption">{locales[language].SERVICES_CAPTION}</Typography>
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <Box sx={AppointmentStyles().practitionerTabsBox}>
                <Tabs
                  value={false}
                  variant="scrollable"
                  aria-label="visible arrows tabs example"
                  sx={AppointmentStyles().appointmentTabs}
                >
                  {serviceGroupsData?.length === 0 ? (
                    <Typography variant="body2" sx={{ padding: "0 26px" }}>
                      {locales[language].GROUPS_NOT_AVAILABLES}
                    </Typography>
                  ) : (
                    serviceGroupsData?.length &&
                    serviceGroupsData?.map((serviceGrp) => {
                      const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");

                      return (
                        <Tab
                          onClick={() => {
                            setSelectedGroupId(serviceGrp.serviceGroupId);
                          }}
                          sx={
                            serviceGrp.serviceGroupId === selectedGroupId
                              ? ServiceStyles().activeServiceGroup
                              : ServiceStyles().deactiveServiceGroupAppointment
                          }
                          icon={
                            <Box sx={AppointmentStyles().tabsButtonAppointment}>
                              {IconURL && <img src={IconURL} alt="no-icon" style={{ marginLeft: "15px" }} />}
                              <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                                {serviceGrp.serviceGroupName}
                              </Typography>
                            </Box>
                          }
                          key={serviceGrp.serviceGroupId}
                        ></Tab>
                      );
                    })
                  )}
                </Tabs>
              </Box>
              {selectedServiceGroupData && Object.keys(selectedServiceGroupData)?.length && (
                <>
                  <ServicesTreeView
                    serviceSelection={serviceSelection}
                    handleServiceGroup={handleServiceGroup}
                    treeData={selectedServiceGroupData?.services}
                    expanded={expanded}
                    searchParam={""}
                    setExpanded={setExpanded}
                    selectedGroupId={selectedGroupId}
                    serviceGroupName={selectedServiceGroupData?.serviceGroupName}
                  />
                </>
              )}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default ServicesTab;
