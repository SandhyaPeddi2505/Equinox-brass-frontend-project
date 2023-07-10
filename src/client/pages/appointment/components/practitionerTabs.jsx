import React, { useEffect, useState } from "react";
import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  Tab,
  Tabs,
  Typography,
  RadioGroup,
  Radio,
  FormGroup,
  CircularProgress
} from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { getGroupIconURL, getSpecificPractioners } from "@utils/appointment";
import { Controller } from "react-hook-form";
import { PRACTITIONER_TYPES, PRACTITIONER_VALUES, ANY_PRACTITIONER_IDS } from "@config/app-config";
import { isEmpty } from "lodash";
import ServiceStyles from "@pages/services/ServicesStyleConstants";

function PractitionerGroupTabs({
  searchParam,
  serviceGroups,
  selectedGroupId,
  control,
  maleData,
  femaleData,
  nonBinaryData,
  setSelectedGender,
  selectedGender,
  serviceSelectionGrouped,
  setServiceSelectionGrouped,
  practitionerData,
  serviceId,
  practitionerDetails,
  setPractitionerDetails,
  selectedCriteria,
  getGroupData,
  anyPractitioner,
  setAnyPractitioner,
  selectedPractitionerId,
  setSelectedPractitionerId,
  isLoading
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedServiceData, setSelectedServiceData] = useState(null);

  useEffect(() => {
    if (selectedGroupId && serviceGroups.length !== 0) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceData(ServicesByServiceGroupId);
    }
  }, [selectedGroupId, serviceGroups]);

  const findPractitionerById = (practitioners, id) => {
    const practitioner = practitioners.find((practitioner) => practitioner.id === id);
    if (practitioner) {
      const { firstName, lastName, id, gender } = practitioner;
      const name = `${firstName} ${lastName}`;
      return { name, id, trainerPref: PRACTITIONER_TYPES.REQUEST };
      // negative id maintaining to handling the checkbox value incase of any
    } else if (id === -1) {
      return { trainerPref: PRACTITIONER_TYPES.FEMALE_LABEL, id };
    } else if (id === -2) {
      return { trainerPref: PRACTITIONER_TYPES.MALE_LABEL, id };
    } else if (id === -3) {
      return { trainerPref: PRACTITIONER_TYPES.NON_BINARY_LABEL, id };
    } else {
      return { trainerPref: PRACTITIONER_TYPES.ANY };
    }
  };

  const updatePractitionerId = (serviceId, any, pId) => {
    const updatedServiceSelectionGrouped = serviceSelectionGrouped.map((group) => {
      if (group.services) {
        const updatedServices = group.services.map((service) => {
          if (service.serviceId === serviceId) {
            const practitioner = practitionerData && findPractitionerById(practitionerData, parseInt(pId));
            return {
              ...service,
              any,
              trainerPref: practitioner?.trainerPref,
              practitioner: pId !== "" && practitioner,
              selectedAnyIds: pId < 0 && !any && getSpecificPractioners(practitionerData, [{ id: pId }]),
              unSelectedIds: !pId
                ? practitionerData.filter((e) => {
                    return pId != e.id;
                  })
                : pId < 0 &&
                  getSpecificPractioners(
                    practitionerData,
                    ANY_PRACTITIONER_IDS.filter((e) => {
                      return pId != e.id;
                    })
                  )
            };
          }
          return service;
        });
        return {
          ...group,
          services: updatedServices
        };
      }
      return group;
    });
    setPractitionerDetails(updatedServiceSelectionGrouped);
  };

  const handleRadioChange = (pId) => {
    setSelectedGender(pId);
    updatePractitionerId(serviceId, false, pId);
  };

  const matchedData =
    serviceGroups &&
    serviceGroups.filter((item) => {
      return serviceSelectionGrouped.some((selectedItem) => {
        return selectedItem.serviceGroupName === item.serviceGroupName;
      });
    });

  useEffect(() => {
    if (!isEmpty(practitionerDetails)) {
      setServiceSelectionGrouped(practitionerDetails);
    }
  }, [practitionerDetails]);

  const getPractitionerIdToMatch = (serviceSelectionGrouped) => {
    serviceSelectionGrouped?.map((group) => {
      if (group.services) {
        group.services?.filter((service) => {
          if (service.serviceId === serviceId) {
            setSelectedPractitionerId(service?.practitioner?.id);
          }
        });
      }
    });
  };

  useEffect(() => {
    if (serviceSelectionGrouped && serviceId) {
      getPractitionerIdToMatch(serviceSelectionGrouped);
    }
  }, [serviceSelectionGrouped, serviceId]);

  const selectedServiceGroup = serviceSelectionGrouped.find((e) => e.serviceGroupId === selectedCriteria.groupId);

  const getRadioOptions = (data, label, field) => {
    return (
      <Box sx={{ marginRight: "50px" }}>
        <Typography sx={AppointmentStyles().checkBoxTitle}>
          {label === PRACTITIONER_TYPES.MALE_LABEL &&
            locales[language].MALE.concat(" ", locales[language].PRACTITIONER)}
          {label === PRACTITIONER_TYPES.FEMALE_LABEL &&
            locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)}
          {label === PRACTITIONER_TYPES.NON_BINARY_LABEL &&
            locales[language].NON_BINARY.concat(" ", locales[language].PRACTITIONER)}
        </Typography>
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="Any"
            name="radio-buttons-group"
            value={selectedGender}
            onChange={(e) => handleRadioChange(e.target.value)}
          >
            {!isEmpty(data) &&
              data.map((item) => {
                if (searchParam ? item.firstName.includes(searchParam) : true) {
                  return (
                    <>
                      {!isEmpty(selectedPractitionerId) ? (
                        <FormControlLabel
                          disabled={anyPractitioner.includes(serviceId)}
                          key={item.id}
                          value={item.id}
                          control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                          label={item.firstName}
                        />
                      ) : (
                        <FormControlLabel
                          disabled={anyPractitioner.includes(serviceId)}
                          key={item.id}
                          value={item.id}
                          control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                          label={item.firstName}
                          checked={item.id === selectedPractitionerId}
                        />
                      )}
                    </>
                  );
                }
              })}
          </RadioGroup>
        </FormControl>
      </Box>
    );
  };

  return (
    <>
      <Box sx={AppointmentStyles().practitionerTabsBox}>
        <Tabs value={false} variant="scrollable" sx={AppointmentStyles().practitionerTabs}>
          {serviceSelectionGrouped?.length === 0 ? (
            <Typography variant="body2" sx={{ padding: "0 26px" }}>
              {locales[language].GROUPS_NOT_AVAILABLES}
            </Typography>
          ) : (
            serviceSelectionGrouped?.length &&
            serviceSelectionGrouped?.map((serviceGrp) => {
              const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");
              return (
                <>
                  <Tab
                    onClick={() => {
                      getGroupData(
                        serviceGrp.serviceGroupId,
                        serviceGrp.services?.length && serviceGrp.services[0]?.serviceId
                      );
                    }}
                    sx={
                      selectedCriteria.groupId === serviceGrp.serviceGroupId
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
                </>
              );
            })
          )}
        </Tabs>
        <Box>
          <Tabs value={false} variant="scrollable" sx={AppointmentStyles().availabiltyTabs}>
            {selectedServiceGroup?.services?.length &&
              selectedServiceGroup?.services?.map((eachService) => {
                return (
                  <Tab
                    onClick={() => {
                      getGroupData(selectedServiceGroup.serviceGroupId, eachService.serviceId);
                    }}
                    sx={
                      selectedCriteria.serviceId === eachService.serviceId
                        ? AppointmentStyles().activeTabGroup
                        : AppointmentStyles().deactiveTabGroup
                    }
                    icon={
                      <Box sx={AppointmentStyles().subTabsButton}>
                        <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                          {eachService.serviceName}
                        </Typography>
                      </Box>
                    }
                    key={eachService.serviceId}
                  ></Tab>
                );
              })}
          </Tabs>
        </Box>
      </Box>

      {serviceSelectionGrouped.map((group) => {
        if (group.services) {
          return group.services.map((service, key) => {
            if (service.serviceId === serviceId) {
              return (
                <React.Fragment key={service.serviceId}>
                  <FormGroup sx={AppointmentStyles().radioGroups}>
                    <FormControlLabel
                      sx={AppointmentStyles().anyPractitioner}
                      control={<Checkbox sx={AppointmentStyles().checkBoxStyle} />}
                      value=""
                      label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
                      checked={anyPractitioner.includes(serviceId)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setAnyPractitioner((prev) => [...prev, service.serviceId]);
                          updatePractitionerId(serviceId, true, e.target.value);
                        } else {
                          const updateArr = anyPractitioner.filter((item) => item !== serviceId);
                          setAnyPractitioner(updateArr);
                          updatePractitionerId(serviceId, false, e.target.value);
                        }

                        setSelectedGender("");
                      }}
                    />
                  </FormGroup>
                </React.Fragment>
              );
            }
            return null;
          });
        }
        return null;
      })}
      {isLoading ? (
        <CircularProgress color="primary" size={30} sx={{ display: "flex", margin: "auto" }} />
      ) : (
        <>
          {serviceSelectionGrouped?.map((item) => {
            if (item.serviceGroupId === selectedGroupId) {
              return (
                <Controller
                  key={item.serviceGroupId}
                  control={control}
                  name={item.serviceGroupName}
                  render={({ field }) => (
                    <Box sx={{ display: "flex" }}>
                      {getRadioOptions(maleData, PRACTITIONER_TYPES.MALE_LABEL, field)}
                      {getRadioOptions(femaleData, PRACTITIONER_TYPES.FEMALE_LABEL, field)}
                      {getRadioOptions(nonBinaryData, PRACTITIONER_TYPES.NON_BINARY_LABEL, field)}
                    </Box>
                  )}
                />
              );
            }
          })}
        </>
      )}
    </>
  );
}

export default PractitionerGroupTabs;
