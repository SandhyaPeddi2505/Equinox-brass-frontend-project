import React, { useEffect, useState, useRef } from "react";
import { Chip, Paper, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { REDUX_KEYS } from "@config/app-config";
import ServiceProfile from "./ServiceProfile";
import ServiceStyles from "../ServicesStyleConstants";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import { getServiceDetailsById } from "@redux/slices/serviceDetails";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import addOnsData from "@utils/services.json";
import { addServicesData } from "@redux/slices/services.slice";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import Table from "@pages/services/table";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import { size } from "lodash";

const ServiceMeta = ({ selectedService, selectedGroupId, serviceGroupData }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const formRef = useRef();
  const [activeTab, setActiveTab] = useState(1);
  const [editModeOn, setEditModeOn] = useState(false);
  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  console.log("🖖 ~ file: ServiceMeta.jsx:36 ~ serviceDetails:", serviceDetails.addOns);

  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data.locationDetails);

  useEffect(() => {
    dispatch(getServiceDetailsById(selectedService?.id));
    dispatch(fetchLocationDetails());
  }, []);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const saveAddOnsData = (data) => {
    // IF NO ANY SERVICE SELECTED, SHOW ALERT
    if (!size(data)) {
      dispatch(showSnackBar({ open: true, message: locales[language].ATLEAST_ONE_SERVICE, type: "error" }));
      return;
    }
    // dispatch(addServicesData(data))
    dispatch(addServicesData(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].ADD_ONS_MAPPED,
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  const saveCompleData = (data) => {
    // dispatch(addServicesData(data));
    dispatch(addServicesData(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].COMPLE_MAPPED,
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  return (
    <Box sx={ServiceStyles().parentBoxMeta}>
      <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
        <Box sx={ServiceStyles().listItemParentBox}>
          <Typography sx={{ fontWeight: "bold" }}>
            {/* {`${serviceDetails?.name}-  */}
            {selectedService?.name}
            <Chip label={serviceDetails?.serviceType} sx={{ ml: 1 }} />
          </Typography>
          <Box display="flex" justifyContent="flex-end" width="69px">
            {editModeOn ? (
              <>
                <IconButton
                  edge="start"
                  color="inherit"
                  onClick={() => formRef.current.requestSubmit()}
                  className="iconButton doneIcon"
                  aria-label="save"
                >
                  <DoneIcon />
                </IconButton>
                <IconButton
                  edge="start"
                  color="inherit"
                  onClick={() => setEditModeOn(false)}
                  className="iconButton cancelIcon"
                  aria-label="cancel"
                >
                  <CloseIcon />
                </IconButton>
              </>
            ) : (
              <IconButton
                edge="start"
                color="inherit"
                onClick={() => setEditModeOn(true)}
                className="iconButton"
                aria-label="edit"
              >
                <EditIcon />
              </IconButton>
            )}
          </Box>
        </Box>
        <Box sx={ServiceStyles().listItemParentBox}>
          <Typography sx={{ fontSize: "12px" }}>
            {/* {serviceDetails?.description} */}
            {selectedService?.description}
          </Typography>
        </Box>
        <Box sx={{ width: "100%", height: "inherit", typography: "body1", px: 1 }}>
          <TabContext value={activeTab}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <TabList onChange={handleChange}>
                <Tab label={locales[language].PROFILE} value={1} sx={ServiceStyles().tabStyle} />
                <Tab label={locales[language].LOCATION_DEFAULT} value={2} sx={ServiceStyles().tabStyle} />
                <Tab label={locales[language].ADDONS} value={3} sx={ServiceStyles().tabStyle} />
                <Tab label={locales[language].COMPLIMENTRY} value={4} sx={ServiceStyles().tabStyle} />
              </TabList>
            </Box>
            <TabPanel value={1}>
              <ServiceProfile
                Profile={serviceDetails?.profile}
                ServiceType={serviceDetails?.serviceType}
                ServiceGroupName={serviceDetails?.serviceGroupName}
                EditMode={editModeOn}
                selectedGroupId={selectedGroupId}
                serviceGroupData={serviceGroupData}
                formRef={formRef}
                selectedServiceId={selectedService?.id}
              />
            </TabPanel>
            <TabPanel value={2}>
              <Table locationDetailsData={locationDetailsData} />
            </TabPanel>
            <TabPanel value={3}>
              <GroupwiseCheckBoxes
                // checkBoxData={addOnsData}
                saveCheckBoxData={saveAddOnsData}
                type="addOn"
                currentDataID={serviceDetails?.id}
                selectedDataIDs={serviceDetails?.addOns}
                editable={true}
              />
            </TabPanel>
            <TabPanel value={4}>
              <GroupwiseCheckBoxes
                // checkBoxData={addOnsData}
                saveCheckBoxData={saveCompleData}
                type="regular"
                currentDataID={serviceDetails?.id}
                selectedDataIDs={serviceDetails?.complementaryServices}
                editable={true}
              />
            </TabPanel>
          </TabContext>
        </Box>
      </Paper>
    </Box>
  );
};

export default ServiceMeta;
