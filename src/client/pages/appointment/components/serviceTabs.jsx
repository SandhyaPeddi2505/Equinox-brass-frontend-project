import React, { useEffect, useState } from "react";
import { Box, Checkbox, FormControl, FormControlLabel, Tab, Tabs, Tooltip, Typography } from "@mui/material";
import { tabsClasses } from "@mui/material/Tabs";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServiceStyles from "../../services/ServicesStyleConstants";
import { getGroupIconURL } from "@utils/appointment";

function ServiceGroupTabs({
  searchParam,
  serviceGroups,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  handleServiceGroup
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedServiceData, setSelectedServiceData] = useState(null);

  useEffect(() => {
    if (selectedGroupId) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceData(ServicesByServiceGroupId);
    }
  }, [selectedGroupId]);

  const getGroupData = (id) => {
    setSelectedGroupId(id);
  };

  return (
    <>
      <Box sx={{ marginBottom: "24px" }}>
        <Tabs
          value={false}
          variant="scrollable"
          aria-label="visible arrows tabs example"
          sx={{
            flexGrow: 1,
            maxWidth: { xs: 700, sm: 700, lg: "100%" },
            paddingTop: "0",
            paddingBottom: "0",
            [`& .${tabsClasses.scrollButtons}`]: {
              color: "#FFF",
              width: "20px",
              height: "20px",
              marginBottom: "13px",
              borderRadius: "50%",
              backgroundColor: "#8C71DF",
              "&.Mui-disabled": { opacity: 0 }
            }
          }}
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
      {selectedServiceData && (
        <>
          <Typography sx={AppointmentStyles().checkBoxTitle}>{selectedServiceData.name}</Typography>
          <FormControl>
            {selectedServiceData?.services?.length
              ? selectedServiceData?.services.map((service) => {
                  if (searchParam ? service.serviceName.includes(searchParam) : true) {
                    return (
                      <Box sx={{ display: "flex" }} key={service.serviceId}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              id={service.serviceGroupId}
                              name={service.serviceName}
                              checked={
                                serviceSelection?.length &&
                                Boolean(serviceSelection.find((e) => e.serviceId === service.serviceId)?.serviceId)
                              }
                              sx={AppointmentStyles().checkBoxStyle}
                            />
                          }
                          name={service.serviceName}
                          label={service.serviceName}
                          sx={AppointmentStyles().checkBoxLabel}
                          onChange={(e) => handleServiceGroup(e.target.checked, service, selectedServiceData)}
                        />
                        {/* <Tooltip
                                    title="This service is part of one of your packages!"
                                    arrow
                                    placement="right"
                                    size="lg"
                                    variant="outline"
                                    color=""
                                >
                                    <img src={ServiceToolTipIcon} />
                                </Tooltip> */}
                      </Box>
                    );
                  }
                })
              : "No services found"}
          </FormControl>
        </>
      )}
    </>
  );
}

export default ServiceGroupTabs;
