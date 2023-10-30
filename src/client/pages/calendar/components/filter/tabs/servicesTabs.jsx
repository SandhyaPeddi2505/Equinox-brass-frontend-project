import React from "react";
import { Grid, Box, Typography, Tab, Tabs, IconButton } from "@mui/material";
import FilterStyles from "../filterStyleConstant";
import ServiceStyles from "../../../../services/ServicesStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { getGroupIconURL } from "@utils/appointment";
import ServicesTreeView from "../../../../appointment/components/servicesTreeView";
import { Close } from "@mui/icons-material";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import Backdrop from "@components/loader";

const ServicesTab = ({
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  serviceGroupsData,
  selectedServiceGroupData,
  handleServiceGroup,
  handleClose,
  setSelectedFilter,
  selectedFilter,
  expanded,
  setExpanded,
  loading
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  return (
    <>
      {loading ? <Backdrop open={loading} /> : <></>}
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={FilterStyles().boxContentStyle}>
            <Box sx={FilterStyles().boxContentChildStyle}>
              <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
                <Box>
                  <Typography sx={FilterStyles().profileTypography}>{locales[language].SERVICES}</Typography>
                  <Typography variant="caption" sx={FilterStyles().profileDesc}>
                    {locales[language].SERVICES_CAPTION}
                  </Typography>
                </Box>
                <IconButton
                  aria-label="close"
                  color="inherit"
                  onClick={handleClose}
                  sx={FilterStyles().servicesIconClose}
                >
                  <Close sx={AppointmentStyles().appointmentClose} />
                </IconButton>
              </Box>
            </Box>
            <Box sx={FilterStyles().customerIdContainer}>
              <Box sx={FilterStyles().practitionerTabsBox}>
                <Tabs
                  value={false}
                  variant="scrollable"
                  aria-label="visible arrows tabs example"
                  sx={FilterStyles().appointmentTabs}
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
                              ? ServiceStyles().activeServiceGroupAppointment
                              : ServiceStyles().deactiveServiceGroupAppointment
                          }
                          icon={
                            <Box sx={FilterStyles().tabsButtonAppointment}>
                              {IconURL && <img src={IconURL} alt="no-icon" style={{ marginLeft: "15px" }} />}
                              <Typography variant="body2" sx={FilterStyles().tabsTypography}>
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
            </Box>
            <Box>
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
