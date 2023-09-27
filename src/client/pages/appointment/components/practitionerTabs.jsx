import React, { useEffect, useRef } from "react";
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
  FormGroup
} from "@mui/material";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { getGroupIconURL, getFullServiceName } from "@utils/appointment";
import { Controller } from "react-hook-form";
import { PRACTITIONER_TYPES, PREFERENCES } from "@config/app-config";
import { first as _first, isEmpty } from "lodash";
import ServiceStyles from "@pages/services/ServicesStyleConstants";
import Backdrop from "@components/loader";

function PractitionerGroupTabs({
  searchParam,
  selectedGroupId,
  control,
  setSelectedGender,
  selectedGender,
  serviceSelectionGrouped,
  practitionerData,
  serviceId,
  setPractitionerDetails,
  selectedCriteria,
  getGroupData,
  anyPractitioner,
  setAnyPractitioner,
  selectedPractitionerId,
  setSelectedPractitionerId,
  isLoading,
  practitionerValues,
  setSelectedSlots,
  trainerId
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const findPractitionerById = (practitioners, id) => {
    const practitioner = practitioners.find((practitioner) => practitioner.id === id);
    if (practitioner) {
      const { firstName, lastName, id } = practitioner;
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
  const updatePractitionerId = (serviceId, any, pId, defaultData) => {
    const updatedServiceSelectionGrouped = serviceSelectionGrouped.map((group) => {
      if (group.services?.length) {
        const updatedServices = group.services.map((service) => {
          if (service.id === serviceId) {
            const practitioner =
              defaultData || (practitionerData && findPractitionerById(practitionerData, parseInt(pId)));
            let preference = null;
            if (pId !== "" && pId > 0 && practitioner) {
              preference = { type: PREFERENCES.PRACTITIONER, value: practitioner?.id };
            } else if (pId < 0 && !any) {
              preference = { type: PREFERENCES.GENDER, value: PREFERENCES[practitioner?.trainerPref] };
            }
            return {
              ...service,
              any,
              trainerPref: (pId || any) && practitioner?.trainerPref,
              practitioner: pId !== "" && practitioner,
              preference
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
  // to preselect practitioner for appointment from calender
  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    if (trainerId && practitionerData?.length && serviceSelectionGrouped?.length) {
      serviceSelectionGrouped.forEach((element) => {
        if (element?.services?.length) {
          element?.services.forEach((eachService) => {
            const practitioner = practitionerData.find((item) => item.id?.toString() === trainerId?.toString());
            if (!eachService?.practitioner && !eachService?.trainerPref && practitioner) {
              updatePractitionerId(eachService?.id, false, trainerId);
            }
          });
        }
      });
    }
  }, [serviceSelectionGrouped, practitionerData, trainerId]);

  const handleRadioChange = (pId) => {
    setSelectedGender(pId);
    setSelectedSlots((prev) => (prev?.length ? prev.filter((e) => e.serviceId !== serviceId) : []));
    updatePractitionerId(serviceId, false, pId);
  };

  const getPractitionerIdToMatch = (serviceSelectionGrouped) => {
    serviceSelectionGrouped?.map((group) => {
      if (group.services?.length) {
        group.services.filter((service) => {
          if (service.id === serviceId) {
            setSelectedPractitionerId(service?.practitioner?.id);
          }
        });
      }
    });
  };

  useEffect(() => {
    if (serviceSelectionGrouped?.length && serviceId) {
      getPractitionerIdToMatch(serviceSelectionGrouped);
    }
  }, [serviceSelectionGrouped, serviceId]);

  const selectedServiceGroup = serviceSelectionGrouped.find((e) => e.serviceGroupId === selectedCriteria.groupId);

  const getRadioOptions = (data, label) => {
    return data?.length ? (
      <Box sx={{ marginRight: "50px" }}>
        <Typography sx={AppointmentStyles().checkBoxTitle}>
          {practitionerValues?.male?.length
            ? label === PRACTITIONER_TYPES.MALE_LABEL &&
              locales[language].MALE.concat(" ", locales[language].PRACTITIONER)
            : ""}

          {practitionerValues?.female?.length
            ? label === PRACTITIONER_TYPES.FEMALE_LABEL &&
              locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)
            : ""}
          {practitionerValues?.nonBinary?.length
            ? label === PRACTITIONER_TYPES.NON_BINARY_LABEL &&
              locales[language].NON_BINARY.concat(" ", locales[language].PRACTITIONER)
            : ""}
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
                if (
                  searchParam
                    ? item.firstName.toLowerCase().includes(searchParam.toLowerCase()) ||
                      item.lastName.toLowerCase().includes(searchParam.toLowerCase())
                    : true
                ) {
                  return (
                    <>
                      {!isEmpty(selectedPractitionerId) ? (
                        <FormControlLabel
                          disabled={anyPractitioner.includes(serviceId)}
                          key={item.id}
                          value={item.id}
                          control={<Radio disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />}
                          label={item.firstName + " " + item.lastName}
                        />
                      ) : (
                        <FormControlLabel
                          disabled={anyPractitioner.includes(serviceId)}
                          key={item.id}
                          value={item.id}
                          control={<Radio disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />}
                          label={item.firstName + " " + item.lastName}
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
    ) : (
      ""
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
                        serviceGrp.services?.length && _first(serviceGrp.services)?.id
                      );
                    }}
                    sx={
                      selectedCriteria.groupId === serviceGrp.serviceGroupId
                        ? ServiceStyles().activeServiceGroupAppointment
                        : ServiceStyles().deactiveServiceGroupAppointment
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
                      getGroupData(selectedServiceGroup.serviceGroupId, eachService.id);
                    }}
                    sx={
                      selectedCriteria.serviceId === eachService.id
                        ? AppointmentStyles().activeTabGroup
                        : AppointmentStyles().deactiveTabGroup
                    }
                    icon={
                      <Box sx={AppointmentStyles().subTabsButton}>
                        <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                          {getFullServiceName(eachService)}
                        </Typography>
                      </Box>
                    }
                    key={eachService.id}
                  ></Tab>
                );
              })}
          </Tabs>
        </Box>
      </Box>
      {isLoading ? (
        <Backdrop open={isLoading} />
      ) : (
        <>
          {isEmpty(practitionerValues.male) &&
          isEmpty(practitionerValues.female) &&
          isEmpty(practitionerValues.nonBinary) ? (
            locales[language].NO_PRACTITIONER
          ) : (
            <>
              {serviceSelectionGrouped.map((group) => {
                if (group.services) {
                  return group.services.map((service) => {
                    if (service.id === serviceId) {
                      return (
                        <React.Fragment key={service.id}>
                          <FormGroup sx={AppointmentStyles().radioGroups}>
                            <FormControlLabel
                              sx={AppointmentStyles().anyPractitioner}
                              control={
                                <Checkbox disableRipple disableElevation sx={AppointmentStyles().checkBoxStyle} />
                              }
                              value=""
                              label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
                              checked={anyPractitioner.includes(serviceId)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setAnyPractitioner((prev) => [...prev, service.id]);
                                  updatePractitionerId(serviceId, true, e.target.value);
                                } else {
                                  const updateArr = anyPractitioner.filter((item) => item !== serviceId);
                                  setSelectedSlots((prev) =>
                                    prev?.length ? prev.filter((e) => e.serviceId !== serviceId) : []
                                  );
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
                            {Object.values(practitionerValues).length &&
                              getRadioOptions(practitionerValues.male, PRACTITIONER_TYPES.MALE_LABEL, field)}
                            {Object.values(practitionerValues).length &&
                              getRadioOptions(practitionerValues.female, PRACTITIONER_TYPES.FEMALE_LABEL, field)}
                            {Object.values(practitionerValues).length &&
                              getRadioOptions(practitionerValues.nonBinary, PRACTITIONER_TYPES.NON_BINARY_LABEL, field)}
                          </Box>
                        )}
                      />
                    );
                  }
                })}
              </>
            </>
          )}
        </>
      )}
    </>
  );
}

export default PractitionerGroupTabs;
