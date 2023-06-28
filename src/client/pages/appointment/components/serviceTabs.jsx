import React, { useEffect, useState } from "react";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServiceStyles from "../../services/ServicesStyleConstants";
import { getGroupIconURL } from "@utils/appointment";
import ServicesTreeView from "./servicesTreeView";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";

function ServiceGroupTabs({
  serviceGroups,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  handleServiceGroup,
  expanded,
  setExpanded,
  selectedServiceGroupData,
  setSelectedServiceGroupData
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  useEffect(() => {
    if (selectedGroupId) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceGroupData(ServicesByServiceGroupId);
    }
  }, [selectedGroupId]);

  const getGroupData = (id) => {
    setSelectedGroupId(id);
  };

  return (
    <>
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
                <Tab
                  onClick={() => {
                    getGroupData(serviceGrp.serviceGroupId);
                  }}
                  sx={
                    selectedGroupId === serviceGrp.serviceGroupId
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
              );
            })
          )}
        </Tabs>
      </Box>
      {selectedServiceGroupData && (
        <>
          <Typography sx={AppointmentStyles().checkBoxTitle}>{selectedServiceGroupData.name}</Typography>
          <ServicesTreeView
            serviceSelection={serviceSelection}
            handleServiceGroup={handleServiceGroup}
            treeData={selectedServiceGroupData?.services}
            expanded={expanded}
            setExpanded={setExpanded}
            selectedGroupId={selectedGroupId}
            serviceGroupName={selectedServiceGroupData?.serviceGroupName}
          />
        </>
      )}
      <Box sx={AppointmentStyles().serviceNoteText}>
        {" "}
        <img src={ServiceToolTipIcon} style={AppointmentStyles().serviceNoteToolTip} />{" "}
        {locales[language].PART_OF_PACKAGE} {locales[language].SERVICE_NOTE}
      </Box>{" "}
    </>
  );
}

export default ServiceGroupTabs;
