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
  serviceSelectionGrouped
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedServiceData, setSelectedServiceData] = useState(null);
  const [anyPractitioner, setAnyPractitioner] = useState(false);
  // console.log(serviceSelectionGrouped);

  useEffect(() => {
    if (selectedGroupId) {
      const ServicesByServiceGroupId = serviceGroups.find((e) => e.serviceGroupId === selectedGroupId);
      setSelectedServiceData(ServicesByServiceGroupId);
    }
  }, [selectedGroupId]);

  const getGroupData = (id) => {
    setSelectedGroupId(id);
  };

  function pushUniqueObject(arr, obj) {
    console.log(obj);
    const isDuplicate = arr.some((item) => {
      return item.serviceGroup === obj.serviceGroup && item.selectedPractitioner === obj.selectedPractitioner;
    });

    if (!isDuplicate) {
      arr.push(obj);
    }

    console.log(arr);
    return arr;
  }

  const handleRadioChange = (value) => {
    const newValues = [];
    setSelectedGender(value);
    const obj = { serviceGroupName: selectedServiceData.displayName, selectedPractitionerId: parseInt(value) };
    const serviceObj = serviceSelectionGrouped.find((e) => e.serviceGroupName === selectedServiceData.displayName);
    console.log(serviceObj, "serviceSelectionGrouped");
    if (!isEmpty(value)) {
      pushUniqueObject(newValues, obj);
    }
    console.log(newValues);
  };

  const getRadioOptions = (data, label, field) => {
    return (
      <Box sx={{ marginRight: "50px" }}>
        <Typography sx={AppointmentStyles().checkBoxTitle}>
          {label === "male" && locales[language].MALE.concat(" ", locales[language].PRACTITIONER)}
          {label === "female" && locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)}
          {label === "nonBinary" && locales[language].NON_BINARY.concat(" ", locales[language].PRACTITIONER)}
        </Typography>
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="Any"
            name="radio-buttons-group"
            value={selectedGender}
            // {...field}
            onChange={(e) => handleRadioChange(e.target.value)}
          >
            <FormControlLabel
              disabled={anyPractitioner}
              value={0}
              control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
              label={"Any"}
            />
            {data.map((item) => {
              if (searchParam ? item.firstName.includes(searchParam) : true) {
                return (
                  <FormControlLabel
                    disabled={anyPractitioner}
                    key={item.id}
                    value={item.id}
                    control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                    label={item.firstName}
                  />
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
      <FormGroup sx={{ marginTop: "18px", marginBottom: "18px" }}>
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
                  {getRadioOptions(maleData, "male", field)}
                  {getRadioOptions(femaleData, "female", field)}
                  {getRadioOptions(nonBinaryData, "nonBinary", field)}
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
