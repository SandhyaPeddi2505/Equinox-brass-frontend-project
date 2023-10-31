import React, { useState, useEffect, useRef, Suspense } from "react";
import PropTypes from "prop-types";
import { Box, Button, Dialog, DialogContent, Divider, Typography } from "@mui/material";
import { locales } from "@translations";
import dayjs from "dayjs";
import { useSelector, useDispatch } from "react-redux";
import FilterStyles from "./filterStyleConstant";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import GenderTab from "./tabs/genderTab";
import DateTab from "./tabs/dateTab";
import CustomerTab from "./tabs/customerTab";
import PractitionerTab from "./tabs/practitionerTab";
import ServicesTab from "./tabs/servicesTabs";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { isEmpty, first as _first } from "lodash";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import SuspenseLoader from "@components/loaders/SuspenseLoader";
import moment from "moment";
import { DATE_CONFIG } from "@config/app-config";
import { findServiceElementId, getAllFathers } from "@utils/appointment";

const FilterDialogTabs = ({
  open,
  onClose,
  practitionersData,
  filterData,
  setFilterApplied,
  setOpenFilter,
  filters,
  fetchEventsList,
  setFilters,
  defaultDate,
  setSelectedFilter,
  selectedFilter,
  serviceSelection,
  setServiceSelection
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const serviceGroupsData = useSelector((state) => state.serviceGroupDetails?.data?.data);
  let defaulLocation = {};
  if (!isEmpty(localStorage.getItem("selectedSpaLocation"))) {
    defaulLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  }

  const dispatch = useDispatch();
  // gender selection tab
  const [genderPref, setGenderPref] = useState(filters?.gender || []);
  // dateSelector tab
  const [datePref, setDatePref] = useState(filters?.date ? dayjs(filters?.date) : dayjs(new Date(defaultDate)));
  // practitioner tab
  const [practitionerId, setPractitionerId] = useState(filters?.practitionerIds || []);
  // customer tab
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState(filters?.customerId || null);
  const [clearCustomer, setCleatCustomer] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // service
  const [serviceGroups, setServiceGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState();
  const [selectedServices, setSelectedServices] = useState(filters?.service); // selected serviceid
  const [expanded, setExpanded] = useState([]);
  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState(null);
  const [loading, setLoading] = useState(false);
  // default tab value
  const [value, setValue] = useState(1);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  useEffect(() => {
    setLoading(true);
    dispatch(getServiceGroups()).then((resp) => {
      setLoading(false);
      if (resp?.payload?.data?.length) {
        setServiceGroups(resp?.payload?.data);
        setSelectedGroupId(_first(resp?.payload?.data)?.serviceGroupId);
      }
    });
  }, []);

  function changeKeyNames(obj, keyMap) {
    if (Array.isArray(obj)) {
      return obj?.map((item) => changeKeyNames(item, keyMap));
    } else if (typeof obj === "object") {
      const newObj = {};
      for (const key in obj) {
        if (obj?.hasOwnProperty(key)) {
          const newKey = keyMap[key] || key;
          newObj[newKey] = changeKeyNames(obj[key], keyMap);
        }
      }
      return newObj;
    } else {
      return obj;
    }
  }

  useEffect(() => {
    if (selectedGroupId && serviceGroups?.length) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      const keyMap = {
        serviceId: "id",
        serviceName: "name"
      };
      const modifiedData = changeKeyNames(ServicesByServiceGroupId, keyMap);
      setSelectedServiceGroupData(modifiedData);
    }
  }, [serviceGroups, selectedGroupId]);

  const handleServiceGroup = (event, service) => {
    if (serviceSelection?.length && serviceSelection.find((e) => e.id === service.id)) {
      setServiceSelection((prev) => prev.filter((node) => ![service.id].includes(node.id)));
    } else {
      setServiceSelection((prev) => [...prev].concat(service));
    }
  };

  useEffect(() => {
    const ids = [];
    const filterServices = [];
    if (serviceSelection) {
      serviceSelection.forEach((item) => {
        const isAvailable = ids?.some((i) => {
          if (ids.includes(item?.id)) return i;
        });
        if (!isAvailable) {
          ids.push(item?.id);
          filterServices.push(
            `${!isEmpty(item?.masterServicesName) ? item?.masterServicesName : ""} ${item?.displayName}`
          );
        }
      });
    }
    selectedFilter.service = filterServices;
    setSelectedFilter(selectedFilter);
    setSelectedServices(ids);
  }, [serviceSelection]);

  useEffect(() => {
    if (selectedServiceGroupData && !isEmpty(selectedServiceGroupData) && serviceSelection?.length) {
      let nodeIds = [];
      const value = _first(serviceSelection)?.name?.substring(0, 2);
      if (value && selectedServiceGroupData && !isEmpty(selectedServiceGroupData)) {
        const listOfIds = findServiceElementId(value, selectedServiceGroupData?.services);
        // Collecting all parent ID's to expand the tree
        nodeIds = nodeIds?.concat(listOfIds?.map((item) => item?.parentServiceId));
        getAllFathers(_first(nodeIds), selectedServiceGroupData?.services, nodeIds);
      }
      setExpanded(nodeIds);
    }
  }, [serviceSelection, selectedServiceGroupData]);

  const clearFilters = () => {
    const date = filters.date;
    setGenderPref([]);
    setPractitionerId([]);
    setServiceSelection([]);
    setSelectedServices([]);
    setCustomerId(null);
    setSelectedCustomer(null);
    setCleatCustomer(true);
    setDatePref(dayjs(filters.date));
    setFilterApplied(false);
    setOpenFilter(false);
    setFilters({});
    fetchEventsList(date);
    setSelectedFilter({
      cust: null,
      date: dayjs(filters.date),
      service: [],
      genders: [],
      practitioner: []
    });
  };

  const reqBody = {
    locationId: defaulLocation?.locationId,
    date: datePref,
    customerId,
    service: selectedServices,
    gender: genderPref,
    practitionerIds: practitionerId
  };

  const filterCount = () => {
    let count = 0;
    Object.keys(reqBody).map((key) => {
      if (key !== "locationId") {
        if (Array.isArray(reqBody[key])) {
          if (reqBody[key].length > 0) {
            count = count + 1;
          }
        } else {
          if (reqBody[key]) {
            count = count + 1;
          }
        }
      }
    });
    return count;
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
      <Suspense fallback={<SuspenseLoader />}>
        {" "}
        <Dialog
          disableEscapeKeyDown
          open={open}
          onClose={onClose}
          fullWidth
          maxWidth="lg"
          sx={{ width: "1000px", margin: "auto" }}
        >
          <DialogContent sx={FilterStyles().appointmentDialogContent}>
            <Box sx={FilterStyles().tabWrapper}>
              <Tabs
                orientation="vertical"
                variant=""
                value={value}
                disableRipple
                textColor="transparent"
                indicatorColor="primary"
                onChange={handleChange}
                aria-label="Vertical tabs example"
                sx={FilterStyles().verticalTab}
              >
                <Box sx={FilterStyles().verticalTabZero}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography sx={FilterStyles().addFiltersText}>{locales[language].ADD_FILTERS}</Typography>
                    <Button onClick={clearFilters} sx={{ "&:hover": { backgroundColor: "transparent" } }}>
                      <Typography sx={FilterStyles().clearAllText}>{locales[language].CLEAR_ALL}</Typography>
                    </Button>
                  </Box>
                  <Typography sx={FilterStyles().selectedFilterText}>
                    {filterCount()} {"Filters Selected"}
                  </Typography>
                </Box>

                <Tab
                  disableRipple
                  label={
                    <>
                      <Typography
                        sx={{
                          color: "#1A1A1A",
                          fontSize: "14px",
                          fontWeight: "600",
                          textTransform: "capitalize"
                        }}
                      >
                        {locales[language].SEARCH_CUSTOMERS}
                      </Typography>
                      <Typography sx={{ color: "#484848", fontSize: "12px", fontWeight: "400" }}>
                        {selectedFilter?.cust}
                      </Typography>
                    </>
                  }
                  {...a11yProps(1)}
                  sx={FilterStyles().tabsTitle}
                />

                <Tab
                  disableRipple
                  label={
                    <>
                      <Typography
                        sx={{
                          color: "#1A1A1A",
                          fontSize: "14px",
                          fontWeight: "600",
                          textTransform: "capitalize"
                        }}
                      >
                        {locales[language].DATE}
                      </Typography>
                      <Typography sx={{ color: "#484848", fontSize: "12px", fontWeight: "400" }}>
                        {selectedFilter?.date && moment(selectedFilter.date.$d).format(DATE_CONFIG.FULL_MONTH_FORMAT)}
                      </Typography>
                    </>
                  }
                  {...a11yProps(2)}
                  sx={FilterStyles().tabsTitle}
                />

                <Tab
                  disableRipple
                  label={
                    <>
                      <Typography
                        sx={{
                          color: "#1A1A1A",
                          fontSize: "14px",
                          fontWeight: "600",
                          textTransform: "capitalize"
                        }}
                      >
                        {locales[language].SERVICE}
                      </Typography>

                      {selectedFilter?.service.length > 0 &&
                        selectedFilter?.service.map((ser, index) => (
                          <Typography sx={{ color: "#484848", fontSize: "12px", fontWeight: "400" }}>
                            {ser}
                            {index < selectedFilter?.service.length - 1 ? ", " : ""}
                          </Typography>
                        ))}
                    </>
                  }
                  {...a11yProps(3)}
                  sx={FilterStyles().tabsTitle}
                />

                <Tab
                  disableRipple
                  label={
                    <>
                      <Typography
                        sx={{
                          color: "#1A1A1A",
                          fontSize: "14px",
                          fontWeight: "600",
                          textTransform: "capitalize"
                        }}
                      >
                        {locales[language].GENDER}
                      </Typography>
                      <Typography sx={{ color: "#484848", fontSize: "12px", fontWeight: "400" }}>
                        {genderPref.length > 0 &&
                          genderPref.map((gender, index) => {
                            return (
                              <>
                                <span>{`${gender}${index < genderPref.length - 1 ? ", " : ""}`}</span>
                              </>
                            );
                          })}
                      </Typography>
                    </>
                  }
                  {...a11yProps(4)}
                  sx={FilterStyles().tabsTitle}
                />

                <Tab
                  disableRipple
                  label={
                    <>
                      <Typography
                        sx={{
                          color: "#1A1A1A",
                          fontSize: "14px",
                          fontWeight: "600",
                          textTransform: "capitalize"
                        }}
                      >
                        {locales[language].PRACTITIONER}
                      </Typography>
                      <Typography sx={{ color: "#484848", fontSize: "12px", fontWeight: "400" }}>
                        {selectedFilter?.practitioner.length > 0 &&
                          selectedFilter?.practitioner.map((item, index) => {
                            return (
                              <>
                                <span>{`${item.name}${
                                  index < selectedFilter?.practitioner.length - 1 ? ", " : ""
                                }`}</span>
                              </>
                            );
                          })}
                      </Typography>
                    </>
                  }
                  {...a11yProps(5)}
                  sx={FilterStyles().tabsTitle}
                />
              </Tabs>
              <TabPanel value={value} index={1}>
                <CustomerTab
                  customers={customers}
                  handleClose={onClose}
                  setCustomers={setCustomers}
                  clearCustomer={clearCustomer}
                  customerId={customerId}
                  setCustomerId={setCustomerId}
                  selectedCustomer={selectedCustomer}
                  setSelectedCustomer={setSelectedCustomer}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                />
                <Box sx={FilterStyles().applyBtnWrapper}>
                  <Button autoFocus sx={FilterStyles().appointmentDoneBtn} onClick={() => filterData(reqBody)}>
                    {locales[language].APPLY}
                  </Button>
                </Box>
              </TabPanel>
              <TabPanel value={value} index={2}>
                <DateTab
                  datePref={datePref}
                  setDatePref={setDatePref}
                  handleClose={onClose}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                />
                <Box sx={FilterStyles().applyBtnWrapper}>
                  <Button autoFocus sx={FilterStyles().appointmentDoneBtn} onClick={() => filterData(reqBody)}>
                    {locales[language].APPLY}
                  </Button>
                </Box>
              </TabPanel>
              <TabPanel value={value} index={3}>
                <ServicesTab
                  serviceSelection={serviceSelection}
                  handleClose={onClose}
                  serviceGroupsData={serviceGroupsData}
                  setServiceSelection={setServiceSelection}
                  selectedGroupId={selectedGroupId}
                  setSelectedGroupId={setSelectedGroupId}
                  selectedServiceGroupData={selectedServiceGroupData}
                  setSelectedServiceGroupData={setSelectedServiceGroupData}
                  handleServiceGroup={handleServiceGroup}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                  expanded={expanded}
                  setExpanded={setExpanded}
                  loading={loading}
                />
                <Box sx={FilterStyles().applyBtnWrapper}>
                  <Button autoFocus sx={FilterStyles().appointmentDoneBtn} onClick={() => filterData(reqBody)}>
                    {locales[language].APPLY}
                  </Button>
                </Box>
              </TabPanel>
              <TabPanel value={value} index={4}>
                <GenderTab genderPref={genderPref} setGenderPref={setGenderPref} handleClose={onClose} />
                <Box sx={FilterStyles().applyBtnWrapper}>
                  <Button autoFocus sx={FilterStyles().appointmentDoneBtn} onClick={() => filterData(reqBody)}>
                    {locales[language].APPLY}
                  </Button>
                </Box>
              </TabPanel>
              <TabPanel value={value} index={5}>
                <PractitionerTab
                  practitioner={practitionersData}
                  handleClose={onClose}
                  practitionerId={practitionerId}
                  setPractitionerId={setPractitionerId}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                />
                <Box sx={FilterStyles().applyBtnWrapper}>
                  <Button autoFocus sx={FilterStyles().appointmentDoneBtn} onClick={() => filterData(reqBody)}>
                    {locales[language].APPLY}
                  </Button>
                </Box>
              </TabPanel>
            </Box>
          </DialogContent>
        </Dialog>
      </Suspense>
    </>
  );
};

export default FilterDialogTabs;
