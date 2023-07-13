import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Box, Button, Dialog, DialogContent, Typography } from "@mui/material";
import { locales } from "@translations";
import dayjs from "dayjs";
import { useSelector, useDispatch } from "react-redux";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import GenderTab from "./tabs/genderTab";
import DateTab from "./tabs/dateTab";
import CustomerTab from "./tabs/customerTab";
import ServicesTab from "./tabs/servicesTabs";
import PractitionerTab from "./tabs/practitionerTab";
import { getServiceGroups } from "@redux/slices/serviceGroup";

const FilterDialogTabs = ({ open, onClose, practitionersData }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const serviceGroupsData = useSelector((state) => state.serviceGroupDetails?.data?.data);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  // gender selection tab
  const [genderPref, setGenderPref] = useState([]);
  // dateSelector tab
  const [datePref, setDatePref] = useState(dayjs(new Date()));
  // practitioner tab
  const [practitionerId, setPractitionerId] = useState(null);
  // customer tab
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // service
  const [serviceGroups, setServiceGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [serviceSelection, setServiceSelection] = useState([]);
  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState(null);

  // default tab value
  const [value, setValue] = useState(1);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    dispatch(getServiceGroups()).then((resp) => {
      if (resp?.payload?.data?.length) {
        setServiceGroups(resp?.payload?.data);
        setSelectedGroupId(resp?.payload?.data[0]?.serviceGroupId);
      }
    });
  }, []);

  useEffect(() => {
    console.log(selectedGroupId, serviceGroups?.length)
    if (selectedGroupId && serviceGroups?.length) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      console.log(ServicesByServiceGroupId, "ServicesByServiceGroupId");
      setSelectedServiceGroupData(ServicesByServiceGroupId);
    }
  }, [serviceGroups, selectedGroupId]);

  const handleServiceGroup = (event, service) => {
    // if (event?.stopPropagation) {
    //   event.stopPropagation();
    // }
    // if (serviceSelection?.length && serviceSelection.find((e) => e.id === service.id)) {
    //   if (serviceSelection?.length === 1) {
    //     setServiceSelectionGrouped([]);
    //   }
    //   setServiceSelection((prevSelectedNodes) => prevSelectedNodes.filter((node) => ![service.id].includes(node.id)));
    // } else {
    //   if (service.services) {
    //     delete service.services;
    //   }
    //   setServiceSelection((prevSelectedNodes) => [...prevSelectedNodes].concat([service]));
    // }
  };
  function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`vertical-tabpanel-${index}`}
        aria-labelledby={`vertical-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            <Typography>{children}</Typography>
          </Box>
        )}
      </div>
    );
  }

  TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired
  };

  function a11yProps(index) {
    return {
      id: `vertical-tab-${index}`,
      "aria-controls": `vertical-tabpanel-${index}`
    };
  }
  return (
    <>
      <Dialog
        disableEscapeKeyDown
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="md"
        PaperProps={DialogStyles().dialogSuccessBoxPaperProps}
      >
        <DialogContent sx={DialogStyles().appointmentDialogContent}>
          <Box
            sx={{
              bgcolor: "background.paper",
              display: "flex"
            }}
          >
            <Tabs
              orientation="vertical"
              variant=""
              value={value}
              onChange={handleChange}
              aria-label="Vertical tabs example"
              sx={{ borderRight: 1, borderColor: "divider" }}
            >
              <Box sx={{ p: 3 }}>
                <Typography>Add Filters</Typography>
              </Box>
              <Tab label="Search Customer" {...a11yProps(1)} />
              <Tab label="Date" {...a11yProps(2)} />
              <Tab label="Service" {...a11yProps(3)} />
              <Tab label="Gender" {...a11yProps(4)} />
              <Tab label="Practitioner" {...a11yProps(5)} />
            </Tabs>
            <TabPanel value={value} index={1}>
              <CustomerTab
                customers={customers}
                setCustomers={setCustomers}
                customerId={customerId}
                setCustomerId={setCustomerId}
                selectedCustomer={selectedCustomer}
                setSelectedCustomer={setSelectedCustomer}
              />
            </TabPanel>
            <TabPanel value={value} index={2}>
              <DateTab datePref={datePref} setDatePref={setDatePref} />
            </TabPanel>
            <TabPanel value={value} index={3}>
              <ServicesTab
                serviceGroupsData={serviceGroupsData}
                setServiceSelection={setServiceSelection}
                serviceSelection={serviceSelection}
                selectedGroupId={selectedGroupId}
                setSelectedGroupId={setSelectedGroupId}
                selectedServiceGroupData={selectedServiceGroupData}
                setSelectedServiceGroupData={setSelectedServiceGroupData}
                handleServiceGroup={handleServiceGroup}
              />
            </TabPanel>
            <TabPanel value={value} index={4}>
              <GenderTab genderPref={genderPref} setGenderPref={setGenderPref} />
            </TabPanel>
            <TabPanel value={value} index={5}>
              <PractitionerTab
                practitioner={practitionersData}
                practitionerId={practitionerId}
                setPractitionerId={setPractitionerId}
              />
            </TabPanel>
          </Box>
          <Box
            sx={{
              display: "flex"
            }}
          >
            <Button autoFocus sx={DialogStyles().appointmentDoneBtn} onClick={() => console.log("Apply")}>
              {locales[language].APPLY}
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FilterDialogTabs;
