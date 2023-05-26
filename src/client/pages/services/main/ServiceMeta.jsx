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
// import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import GroupwiseCheckBoxes from "../common/groupwiseCheckbox";
import { addServicesData } from "@redux/slices/services.slice";
import { fetchLocationDetails } from "@redux/slices/locationDefultSlice";
import Table from "@pages/services/table";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import { size } from "lodash";
import EditAction from "@assets/images/svg/editAction.svg";

const ServiceMeta = ({ selectedService, selectedGroupId, serviceGroupData }) => {
  console.log("🖖 ~ file: ServiceMeta.jsx:28 ~ ServiceMeta ~ selectedService:", selectedService);
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const formRef = useRef();
  const [activeTab, setActiveTab] = useState(1);
  const [editModeOn, setEditModeOn] = useState(false);
  const dispatch = useDispatch();

  const serviceDetailsData = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const serviceDetails = serviceDetailsData.data;

  const locationDetailsData = useSelector((state) => state.locationDefultReducer.LocationListing.data);

  useEffect(() => {
    // console.log("selectedService", selectedService);
    dispatch(fetchLocationDetails(selectedService?.serviceId));
    // if (selectedService?.serviceId) {
    // console.log("Called Location", selectedService);
    dispatch(getServiceDetailsById(selectedService?.serviceId));
    // dispatch(fetchLocationDetails(10));
    // }
  }, [selectedService?.serviceId]);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const saveAddOnsData = (addOnIds) => {
    // IF NO ANY SERVICE SELECTED, SHOW ALERT
    if (!size(addOnIds)) {
      dispatch(showSnackBar({ open: true, message: locales[language].ATLEAST_ONE_SERVICE, type: "error" }));
      return;
    }
    const data = {
      serviceType: "ADDON",
      eventTypeId: selectedService.serviceId,
      addOnEventTypeID: addOnIds,
      createdOn: "",
      modifiedOn: "",
      createdBy: "",
      modifiedBy: ""
    };

    dispatch(addServicesData(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].ADDON_SERVICES.concat(
              " ",
              locales[language].SAVED,
              " ",
              locales[language].SUCCESSFULLY
            ),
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

  const saveCompleData = (compleIDs) => {
    if (!size(compleIDs)) {
      dispatch(showSnackBar({ open: true, message: locales[language].ATLEAST_ONE_SERVICE, type: "error" }));
      return;
    }

    const data = {
      serviceType: "REGULAR",
      eventTypeId: selectedService.serviceId,
      addOnEventTypeID: compleIDs,
      createdOn: "",
      modifiedOn: "",
      createdBy: "",
      modifiedBy: ""
    };

    dispatch(addServicesData(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].COMPLIMENTRY.concat(
              " ",
              locales[language].SERVICES,
              " ",
              locales[language].SAVED,
              " ",
              locales[language].SUCCESSFULLY
            ),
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
            {serviceDetails?.name}
            <Chip label={serviceDetails?.eventServiceType} sx={{ ml: 1 }} />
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
                <img src={EditAction} />
              </IconButton>
            )}
          </Box>
        </Box>
        <Box sx={ServiceStyles().listItemParentBox}>
          <Typography sx={{ fontSize: "12px" }}>{serviceDetails?.description}</Typography>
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
              {/* <ServiceProfile
                Profile={serviceDetails?.profile}
                ServiceType={serviceDetails?.serviceType}
                ServiceGroupName={serviceDetails?.serviceGroupName}
                EditMode={editModeOn}
                selectedGroupId={selectedGroupId}
                serviceGroupData={serviceGroupData}
                formRef={formRef}
                selectedServiceId={selectedService?.id}
              /> */}
              <ServiceProfile
                Profile={serviceDetails}
                ServiceType={serviceDetails?.eventServiceType}
                ServiceGroupName={serviceDetails?.serviceGroupName}
                EditMode={editModeOn}
                selectedGroupId={selectedGroupId}
                serviceGroupData={serviceGroupData?.data}
                formRef={formRef}
                selectedServiceId={selectedService?.serviceId}
              />
            </TabPanel>
            <TabPanel value={2}>
              <Table locationDetailsData={locationDetailsData} />
            </TabPanel>
            <TabPanel value={3}>
              <GroupwiseCheckBoxes
                saveCheckBoxData={saveAddOnsData}
                type="ADDON"
                currentDataID={selectedService?.serviceId}
                selectedDataIDs={serviceDetails?.addOns}
                editable={true}
              />
            </TabPanel>
            <TabPanel value={4}>
              <GroupwiseCheckBoxes
                saveCheckBoxData={saveCompleData}
                type="REGULAR"
                currentDataID={selectedService?.serviceId}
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
