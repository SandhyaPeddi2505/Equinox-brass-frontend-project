import React, { useEffect, useState } from "react";
import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  Tab,
  Tabs,
  Tooltip,
  Typography,
  RadioGroup,
  Radio,
  FormGroup
} from "@mui/material";
import { tabsClasses } from "@mui/material/Tabs";
import AppointmentStyles from "../AppointmentStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import ServiceStyles from "../../services/ServicesStyleConstants";
import { getGroupIconURL } from "@utils/appointment";
import { Controller } from "react-hook-form";
import { PRACTITIONER_TYPES } from "@config/app-config";
import { isEmpty } from "lodash";

function PractitionerGroupTabs({
  searchParam,
  serviceGroups,
  selectedGroupId,
  setSelectedGroupId,
  serviceSelection,
  handleServiceGroup,
  control,
  maleData,
  femaleData,
  nonBinaryData,
  watch,
  getValues,
  setSelectedGender,
  selectedGender,
  serviceSelectionGrouped,
  setServiceSelectionGrouped,
  practitionerData
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedServiceData, setSelectedServiceData] = useState(null);
  const [anyPractitioner, setAnyPractitioner] = useState(false);
  useEffect(() => {
    if (selectedGroupId && serviceGroups.length !== 0) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceData(ServicesByServiceGroupId);
    }
  }, [selectedGroupId, serviceGroups]);

  const getGroupData = (id) => {
    setSelectedGroupId(id);
  };

  const handleRadioChange = (value) => {
    setSelectedGender(value);
    if (!isEmpty(selectedServiceData)) {
      const serviceObj = serviceSelectionGrouped.find(
        (e) => e.serviceGroupName === selectedServiceData.serviceGroupName
      );
      serviceObj.practitionerId = parseInt(value);
      setServiceSelectionGrouped([...serviceSelectionGrouped, ...serviceObj]);
    }
  };
  const matchedData =
    serviceGroups &&
    serviceGroups.filter((item) => {
      return serviceSelectionGrouped.some((selectedItem) => {
        return selectedItem.serviceGroupName === item.serviceGroupName;
      });
    });

  console.log(serviceSelectionGrouped, "selected states from services");

  const findSelectedPractitioner =
    serviceSelectionGrouped && serviceSelectionGrouped?.map((item) => item.practitonerId);

  const checkIdMatch = (id, idArray) => {
    return idArray.some((item) => item === id);
  };

  console.log(!isEmpty(findSelectedPractitioner));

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
                      {isEmpty(findSelectedPractitioner) ? (
                        <FormControlLabel
                          disabled={anyPractitioner}
                          key={item.id}
                          value={item.id}
                          control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                          label={item.firstName}
                          checked={checkIdMatch(item.id, findSelectedPractitioner)}
                        />
                      ) : (
                        <FormControlLabel
                          disabled={anyPractitioner}
                          key={item.id}
                          value={item.id}
                          control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                          label={item.firstName}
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
            matchedData?.length &&
            matchedData?.map((serviceGrp) => {
              const IconURL = getGroupIconURL(serviceGrp.iconURL ? serviceGrp.iconURL : "");
              // only last selected data will show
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
      <FormGroup sx={AppointmentStyles().radioGroups}>
        <FormControlLabel
          sx={AppointmentStyles().anyPractitioner}
          control={<Checkbox sx={AppointmentStyles().checkBoxStyle} />}
          value=""
          label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
          onChange={() => {
            setAnyPractitioner(!anyPractitioner);
            setSelectedGender("");
          }}
        />
      </FormGroup>

      {serviceGroups?.map((item) => {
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
  );
}

export default PractitionerGroupTabs;
