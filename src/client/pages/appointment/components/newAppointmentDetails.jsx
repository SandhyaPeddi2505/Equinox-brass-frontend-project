import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box, Tab, Tabs } from "@mui/material";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import TabContext from "@mui/lab/TabContext";
import { appointmentHistoryList } from "@redux/slices/client/clientHistory.slice";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { getServicePackageGroups } from "@redux/slices/servicePackage.slice";
import ClientDetails from "./clientDetails";
import AppointmentHistoryTable from "../table/appointmentHistory";
import ServicePackagesTable from "../table/servicePackages";
import { REDUX_KEYS } from "@config/app-config";
import AppointmentStyles from "../AppointmentStyleConstants";
import Backdrop from "@components/loader";
import { first as _first } from "lodash";

const NewAppointmentDetails = ({ externalId, isQuickBook }) => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("1");

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  const globalReducer = useSelector((state) => state.globalReducer);
  const detailsData = useSelector((state) => state.clientDetails?.data?.data);
  const addNewClientLoading = useSelector((state) => state.addNewClientReducer?.addClientListing?.loading);
  const detailsDataLoading = useSelector((state) => state.clientDetails?.loading);
  const appointmentHistoryLoading = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]?.loading);
  const appointmentHistoryData = useSelector((store) => store[REDUX_KEYS.CLIENT_HISTORY]).data.data;
  const servicePackagesData = useSelector((state) => state.servicePackage.data?.data);
  const servicePackagesDataLoading = useSelector((state) => state.servicePackage?.loading);
  const { language } = globalReducer;
  const AppointmentHistoryTableCells = [
    locales[language].SERVICES,
    locales[language].DATE_TIME,
    locales[language].LOCATION,
    locales[language].TOTAL_AMOUNT,
    locales[language].STATUS
  ];

  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    if (externalId && !isQuickBook) {
      dispatch(getClientDetails(externalId));
    }
    if (externalId) {
      dispatch(appointmentHistoryList({ clientId: externalId, flag: true }));
      dispatch(getServicePackageGroups(externalId));
    }
  }, [externalId, isQuickBook]);

  const getLastPractitioners = (appointmentHistoryData) => {
    const practitionerName = appointmentHistoryData?.length
      ? appointmentHistoryData.map((item) => {
          if (item.serviceDetails?.length) {
            return _first(item.serviceDetails)?.firstName;
          }
        })
      : "";
    return practitionerName && _first(practitionerName).toString();
  };
  return (
    <>
      <>
        {detailsDataLoading || appointmentHistoryLoading || servicePackagesDataLoading || addNewClientLoading ? (
          <Backdrop
            open={detailsDataLoading || appointmentHistoryLoading || servicePackagesDataLoading || addNewClientLoading}
          />
        ) : (
          <Box sx={AppointmentStyles().newAppointmentDetailsWrapper}>
            <ClientDetails
              detailsData={{ ...detailsData, lastPractitioner: getLastPractitioners(appointmentHistoryData) }}
            />
            <TabContext value={activeTab}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs value={activeTab} onChange={handleChange}>
                  <Tab label={locales[language].APPOINTMENT_HISTORY} value="1" />
                  <Tab label={locales[language].SERVICE_PACKAGES} value="2" />
                </Tabs>
              </Box>
              <TabPanel value="1" sx={{ padding: "0" }}>
                {" "}
                <AppointmentHistoryTable
                  cell={AppointmentHistoryTableCells}
                  appointmentHistoryData={appointmentHistoryData}
                />
              </TabPanel>
              <TabPanel
                value="2"
                sx={{
                  padding: "0",
                  ".MuiTableContainer-root": {
                    width: "100% !important"
                  }
                }}
              >
                <ServicePackagesTable servicePackagesData={servicePackagesData} />
              </TabPanel>
            </TabContext>
          </Box>
        )}
      </>
    </>
  );
};

export default NewAppointmentDetails;
