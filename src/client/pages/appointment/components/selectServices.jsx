import React, { useEffect, useState, useRef } from "react";
import { Box, Button, Divider, Grid, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import ServiceGroupTabs from "@pages/appointment/components/serviceTabs";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import YourServiceSelection from "@pages/appointment/components/yourServiceSelections";
import { getServicePackagesByLocationAndClientIds } from "@redux/slices/servicePackage.slice";
import ServicePackages from "@pages/appointment/table/servicePackages";
import {
  checkPractitionerData,
  findServiceElementId,
  getAllFathers,
  getAllParentServiceNames
} from "@utils/appointment";
import { USER_APPROACH } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import { fetchServicesByLocationId, fetchServicesByLocationIdAndTrainer } from "@redux/slices/appointmentSlice";
import Backdrop from "@components/loader";
import { first as _first, isEmpty, uniq as _uniq } from "lodash";
import { isServiceSelected } from "../../../utils/appointmentTabs";

const SelectServices = ({
  clientId,
  defaultServiceGroup,
  selectUserApproach,
  handleClose,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  setServiceSelection,
  serviceSelectionGrouped,
  setServicePackageSelection,
  servicePackageSelection,
  locationId,
  isFormEditMode,
  isDisableFormValues,
  handleRemoveService,
  allTabsPayload,
  trainerId
}) => {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const isServiceGroupsLoading = useSelector((state) => state.appointment.loading);
  const servicesByLocation = useSelector((state) => state.appointment?.data?.data);
  // const servicePackagesData = useSelector((state) => state.servicePackage.data?.data);
  const servicePackagesData = [
    {
      id: "42128240",

      servicePackageName: "Promo -Related Spa Service 50-min 1Pk\n",

      startDate: "2023-08-28T00:56:10.020+00:00",

      validTill: "2024-02-27T23:30:00.000+00:00",

      countryCode: "US",

      location: "Equinox Online US",

      totalAmount: 0.0,

      quantity: 1,

      services: [
        {
          eventTypeId: null,

          serviceName: "Promo -Related Spa Service 50-min 1Pk\n",

          duration: 50,

          totalDuration: 70,

          isServiceAvailed: null,

          eventCode: "9310",

          addOns: null
        }
      ],

      paymentDetails: {
        servicePackageName: null,

        numberOfPackages: 1,

        discount: null,

        gratuity: null,

        tax: 0.0,

        grandTotal: 0.0
      }
    },

    {
      id: "42128240",

      servicePackageName: "HydraFacial 25 min 1 pk",

      startDate: "2023-08-28T00:56:10.083+00:00",

      validTill: "2024-02-27T23:30:00.000+00:00",

      countryCode: "US",

      location: "Equinox Online US",

      totalAmount: 180.0,

      quantity: 1,

      services: [
        {
          eventTypeId: null,

          serviceName: "HydraFacial 25 min 1 pk",

          duration: 25,

          totalDuration: 30,

          isServiceAvailed: null,

          eventCode: "13066253",

          addOns: null
        }
      ],

      paymentDetails: {
        servicePackageName: null,

        numberOfPackages: 1,

        discount: null,

        gratuity: null,

        tax: 0.0,

        grandTotal: 180.0
      }
    },

    {
      id: "42128240",

      servicePackageName: "Bodywork 110 min 1 pk",

      startDate: "2023-08-28T00:56:10.253+00:00",

      validTill: "2024-02-27T23:30:00.000+00:00",

      countryCode: "US",

      location: "Equinox Online US",

      totalAmount: 240.0,

      quantity: 1,

      services: [
        {
          eventTypeId: null,

          serviceName: "Bodywork 110 min 1 pk",

          duration: 80,

          totalDuration: 80,

          isServiceAvailed: null,

          eventCode: "17301183",

          addOns: null
        }
      ],

      paymentDetails: {
        servicePackageName: null,

        numberOfPackages: 1,

        discount: null,

        gratuity: null,

        tax: 0.0,

        grandTotal: 240.0
      }
    },

    {
      id: "42128240",

      servicePackageName: "HydraFacial Deluxe 80 min 1 pk",

      startDate: "2023-08-28T00:56:10.143+00:00",

      validTill: "2024-02-27T23:30:00.000+00:00",

      countryCode: "US",

      location: "Equinox Online US",

      totalAmount: 250.0,

      quantity: 1,

      services: [
        {
          eventTypeId: null,

          serviceName: "HydraFacial Deluxe 80 min 1 pk",

          duration: 0,

          totalDuration: 0,

          isServiceAvailed: null,

          eventCode: "sr72068",

          addOns: null
        }
      ],

      paymentDetails: {
        servicePackageName: null,

        numberOfPackages: 1,

        discount: null,

        gratuity: null,

        tax: 0.0,

        grandTotal: 250.0
      }
    },

    {
      id: "42128240",

      servicePackageName: "Renew Facial 50 min 6 pk",

      startDate: "2023-08-28T00:56:10.207+00:00",

      validTill: "2024-02-27T23:30:00.000+00:00",

      countryCode: "US",

      location: "Equinox Online US",

      totalAmount: 675.0,

      quantity: 6,

      services: [
        {
          eventTypeId: null,

          serviceName: "Renew Facial 50 min 6 pk",

          duration: null,

          totalDuration: null,

          isServiceAvailed: null,

          eventCode: "1790181-06",

          addOns: null
        }
      ],

      paymentDetails: {
        servicePackageName: null,

        numberOfPackages: 6,

        discount: null,

        gratuity: null,

        tax: 0.0,

        grandTotal: 675.0
      }
    }
  ];
  const [isShowServicePackages, setIsShowServicePackages] = useState(false);
  const [expanded, setExpanded] = useState([]);
  const [selectedServiceGroupData, setSelectedServiceGroupData] = useState(null);
  const [searchParam, setSearchParam] = useState(null);

  const isFetchingServicePackages = useRef(true);
  useEffect(() => {
    if (isFetchingServicePackages.current) {
      isFetchingServicePackages.current = false;
      return;
    }
    if (clientId) {
      dispatch(getServicePackagesByLocationAndClientIds({ clientId, locationId }));
    }
  }, [clientId, locationId]);

  const isFetchingServices = useRef(true);
  useEffect(() => {
    if (isFetchingServices.current) {
      isFetchingServices.current = false;
      return;
    }
    if (locationId) {
      if (trainerId) {
        const payload = { locationId, trainerId };
        dispatch(fetchServicesByLocationIdAndTrainer(payload));
      } else dispatch(fetchServicesByLocationId(locationId));
    }
  }, [locationId]);

  useEffect(() => {
    if (selectedGroupId && servicesByLocation?.length) {
      const ServicesByServiceGroupId = servicesByLocation.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceGroupData(ServicesByServiceGroupId);
    } else {
      setSelectedServiceGroupData(null);
    }
  }, [servicesByLocation, selectedGroupId]);

  useEffect(() => {
    if (defaultServiceGroup?.serviceGroupId && servicesByLocation?.length) {
      if (servicesByLocation.find((e) => e.serviceGroupId === defaultServiceGroup?.serviceGroupId)) {
        setSelectedGroupId(defaultServiceGroup?.serviceGroupId);
      } else {
        setSelectedGroupId(_first(servicesByLocation)?.serviceGroupId);
      }
    } else if (servicesByLocation?.length) {
      setSelectedGroupId(_first(servicesByLocation)?.serviceGroupId);
    } else {
      setSelectedGroupId(null);
    }
  }, [defaultServiceGroup, servicesByLocation]);

  const handleServiceGroup = (event, service) => {
    if (event?.stopPropagation) {
      event.stopPropagation();
    }
    const isServiceAvailableInPackages = isServiceAvailable(service.eventCode, true);

    if (serviceSelection?.length && isServiceSelected(serviceSelection, service)) {
      handleRemoveService(service);
      handleServicePackage(false, service);
    } else {
      if (service.services) {
        delete service.services;
      }
      const getPrevData = (prevSelectedNodes, service) => {
        const services = [];
        prevSelectedNodes.forEach((eachService) => {
          const serviceData = checkPractitionerData(serviceSelectionGrouped, eachService.id);
          const serviceWithPractitioner = checkPractitionerData(allTabsPayload, eachService.id);
          if (serviceWithPractitioner) {
            services.push(serviceWithPractitioner);
          } else {
            services.push(serviceData);
          }
        });
        services.push(service);
        return services;
      };
      const parentServiceName = getAllParentServiceNames(selectedServiceGroupData.services, [service.parentServiceId]);
      const modifiedService = {
        ...service,
        parentServiceName: parentServiceName?.length ? _first(_uniq(parentServiceName)) : ""
      };
      if (isServiceAvailableInPackages?.quantity) {
        modifiedService.isPackage = true;
        modifiedService.quantity = isServiceAvailableInPackages.quantity;
        modifiedService.serviceName = isServiceAvailableInPackages.serviceName;
        modifiedService.id = isServiceAvailableInPackages.eventCode;
        handleServicePackage(true, { ...modifiedService });
      }
      setServiceSelection((prevSelectedNodes) =>
        serviceSelectionGrouped?.length
          ? [...getPrevData(prevSelectedNodes, modifiedService)]
          : [...prevSelectedNodes].concat([modifiedService])
      );
    }
  };
  console.log({ serviceSelection, servicePackageSelection });
  const handleServicePackage = (checked, packageData) => {
    if (checked) {
      setServicePackageSelection((prev) => [
        ...prev,
        {
          ...packageData
        }
      ]);
    } else {
      if (servicePackageSelection?.length) {
        const index = servicePackageSelection.findIndex((e) => e.eventCode === packageData.eventCode);
        if (servicePackageSelection?.length === 1) {
          setServicePackageSelection([]);
        } else {
          servicePackageSelection.splice(index, 1);
          setServicePackageSelection([...servicePackageSelection]);
        }
      }
    }
  };

  const handleSearch = (value) => {
    let nodeIds = [];
    if (value && selectedServiceGroupData && !isEmpty(selectedServiceGroupData)) {
      const listOfIds = findServiceElementId(value, selectedServiceGroupData.services);
      // Collecting all parent ID's to expand the tree
      nodeIds = nodeIds.concat(listOfIds.map((item) => item.parentServiceId));
      getAllFathers(_first(nodeIds), selectedServiceGroupData.services, nodeIds);
    }

    setExpanded(nodeIds);
    setSearchParam(value);
  };

  // searching if service is available in direct services/packages
  const isServiceAvailable = (eventCode, isPackages) => {
    let serviceData;
    if (isPackages) {
      if (servicePackagesData?.length) {
        servicePackagesData.forEach((element) => {
          if (element.services?.length) {
            element.services.forEach((item) => {
              if (item.eventCode === eventCode) {
                serviceData = { ...item, quantity: element.quantity, packageId: element.id };
                return "";
              }
            });
          }
        });
      }
    } else {
      function getServiceDetails(item) {
        item.services.forEach((eachService) => {
          if (eachService.eventCode === eventCode) {
            serviceData = { ...eachService, serviceGroupName: item.serviceGroupName };
            return "";
          } else if (eachService?.services?.length) {
            getServiceDetails(eachService);
          }
        });
      }
      servicesByLocation.forEach((item) => {
        if (item.services?.length) {
          getServiceDetails(item);
        }
      });
    }
    return serviceData;
  };

  useEffect(() => {
    if (isFormEditMode && selectedServiceGroupData && !isEmpty(selectedServiceGroupData) && serviceSelection?.length) {
      let nodeIds = [];
      const value = _first(serviceSelection).name.substring(0, 2);
      if (value && selectedServiceGroupData && !isEmpty(selectedServiceGroupData)) {
        const listOfIds = findServiceElementId(value, selectedServiceGroupData.services);
        // Collecting all parent ID's to expand the tree
        nodeIds = nodeIds.concat(listOfIds.map((item) => item.parentServiceId));
        getAllFathers(_first(nodeIds), selectedServiceGroupData.services, nodeIds);
      }
      setExpanded(nodeIds);
    }
  }, [isFormEditMode, serviceSelection, selectedServiceGroupData]);
  return isServiceGroupsLoading ? (
    <Backdrop open={isServiceGroupsLoading} />
  ) : (
    <Box sx={AppointmentStyles().newAppointmentBox}>
      <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
        <Box>
          <Typography sx={AppointmentStyles().dialogTitle}>
            {locales[language].SELECT.concat(" ", locales[language].SERVICES)}
          </Typography>
          <Typography sx={AppointmentStyles().dialogTitleDesc}>
            {locales[language].PLEASE.concat(
              " ",
              locales[language].SELECT,
              " ",
              locales[language].SERVICES,
              " ",
              locales[language].TO_CONTINUE
            )}
          </Typography>
        </Box>
        <IconButton
          aria-label="close"
          color="inherit"
          onClick={handleClose}
          sx={AppointmentStyles().appointmentIconButton}
        >
          <CloseIcon sx={AppointmentStyles().appointmentClose} />
        </IconButton>
      </Box>
      <SearchInput
        placeholder={locales[language].SEARCH.concat(" ", locales[language].SERVICES)}
        label={locales[language].SEARCH.concat(" ", locales[language].SERVICES)}
        disabled={isServiceGroupsLoading}
        onChange={(e) => handleSearch(e.target.value)}
        style={{ width: "32%" }}
      />
      <Button
        sx={
          isShowServicePackages
            ? AppointmentStyles().activeServicePackageButton
            : AppointmentStyles().servicePackageButton
        }
        disabled={selectUserApproach === USER_APPROACH.NEW || isDisableFormValues}
        onClick={() => setIsShowServicePackages(!isShowServicePackages)}
      >
        <Typography sx={AppointmentStyles().servicePackageText}>{locales[language].SERVICE_PACKAGES} </Typography>
        <img src={ServicePackagesIcon} />
      </Button>
      {!isShowServicePackages ? (
        <Grid container sx={AppointmentStyles().servicePackageContainerStyle}>
          <>
            <>
              <Grid item lg={7} md={7}>
                <ServiceGroupTabs
                  serviceGroups={servicesByLocation}
                  setSelectedGroupId={setSelectedGroupId}
                  selectedGroupId={selectedGroupId}
                  serviceSelection={serviceSelection}
                  handleServiceGroup={handleServiceGroup}
                  setServiceSelection={setServiceSelection}
                  expanded={expanded}
                  setExpanded={setExpanded}
                  setSelectedServiceGroupData={setSelectedServiceGroupData}
                  isExistingUser={selectUserApproach === USER_APPROACH.EXISTING}
                  selectedServiceGroupData={selectedServiceGroupData}
                  searchParam={searchParam}
                  isDisableFormValues={isDisableFormValues}
                />
              </Grid>
              {!isDisableFormValues && (
                <>
                  <Divider orientation="vertical" flexItem></Divider>
                  <YourServiceSelection
                    serviceSelectionGrouped={serviceSelectionGrouped}
                    servicePackageSelection={servicePackageSelection}
                    handleServicePackage={handleServicePackage}
                    handleServiceGroup={handleServiceGroup}
                    isExistingUser={selectUserApproach === USER_APPROACH.EXISTING}
                    isServiceAvailable={isServiceAvailable}
                    isFormEditMode={isFormEditMode}
                  />
                </>
              )}
            </>
          </>
        </Grid>
      ) : (
        <Grid container sx={AppointmentStyles().servicePackageContainerStyle2}>
          {servicePackagesData && (
            <ServicePackages
              isFormEditMode={isFormEditMode}
              isServiceAvailable={isServiceAvailable}
              handleServicePackage={handleServicePackage}
              servicePackagesData={servicePackagesData}
              servicePackageSelection={servicePackageSelection}
              isServicesTab
            />
          )}
        </Grid>
      )}
    </Box>
  );
};

export default SelectServices;
