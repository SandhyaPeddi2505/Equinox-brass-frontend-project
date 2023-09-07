import React from "react";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServiceStyles from "../../services/ServicesStyleConstants";
import { getGroupIconURL } from "@utils/appointment";
import ServicesTreeView from "./servicesTreeView";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import { isEmpty } from "lodash";

function ServiceGroupTabs({
  serviceGroups,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  handleServiceGroup,
  expanded,
  setExpanded,
  selectedServiceGroupData,
  isExistingUser,
  searchParam,
  setSelectedServiceGroupData,
  isDisableFormValues,
  isServiceAvailableInServicePackages
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const getGroupData = (id) => {
    if (id !== selectedGroupId) {
      setSelectedGroupId(id);
      setSelectedServiceGroupData(null);
    }
  };
  return (
    <>
      <Box sx={AppointmentStyles().practitionerTabsBox}>
        <Tabs
          value={false}
          variant="scrollable"
          aria-label="visible arrows tabs example"
          sx={AppointmentStyles().appointmentTabs}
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
      {selectedServiceGroupData && !isEmpty(selectedServiceGroupData) && (
        <Box>
          <ServicesTreeView
            serviceSelection={serviceSelection}
            handleServiceGroup={handleServiceGroup}
            treeData={selectedServiceGroupData?.services}
            expanded={expanded}
            searchParam={searchParam}
            setExpanded={setExpanded}
            selectedGroupId={selectedGroupId}
            serviceGroupName={selectedServiceGroupData?.serviceGroupName}
            isDisableFormValues={isDisableFormValues}
            isServiceAvailableInServicePackages={isServiceAvailableInServicePackages}
          />
        </Box>
      )}
      {isExistingUser && (
        <Box sx={AppointmentStyles().serviceNoteText}>
          {" "}
          <img src={ServiceToolTipIcon} style={AppointmentStyles().serviceNoteToolTip} />{" "}
          {locales[language].PART_OF_PACKAGE}
        </Box>
      )}{" "}
    </>
  );
}

export default ServiceGroupTabs;
