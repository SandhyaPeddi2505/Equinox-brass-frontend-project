import React, { useState } from "react";
import { Grid, Box, Typography, Checkbox, FormControlLabel, FormGroup, IconButton } from "@mui/material";
import FilterStyles from "../filterStyleConstant";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { Controller, useForm } from "react-hook-form";
import { PRACTITIONER_TYPES } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import { Close } from "@mui/icons-material";

const PractitionerTab = (props) => {
  const { practitionerId, setPractitionerId, practitioner, handleClose } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [searchParam, setSearchParam] = useState("");
  const { control } = useForm();

  const male = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
  const female = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
  const nonBinary = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);

  const handleCheckboxChange = (event, id, fname) => {
    let filterVals = props.selectedFilter;
    const numValue = Number(id);
    const isChecked = event.target.checked;
    setPractitionerId((prevSelectedIds) => {
      if (isChecked) {
        filterVals.practitioner = [...filterVals.practitioner, { id: numValue, name: fname }];
        return [...prevSelectedIds, numValue];
      } else {
        filterVals.practitioner = filterVals.practitioner.filter((pId) => pId.id !== numValue);
        return prevSelectedIds.filter((pId) => pId !== numValue);
      }
    });
    props.setSelectedFilter(filterVals);
  };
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
        <FormGroup>
          {data.map((item, key) => {
            if (
              searchParam
                ? item.firstName.toLowerCase().includes(searchParam.toLowerCase()) ||
                  item.lastName.toLowerCase().includes(searchParam.toLowerCase())
                : true
            ) {
              return (
                <FormControlLabel
                  key={key}
                  sx={FilterStyles().checkBoxText}
                  control={
                    <Checkbox
                      disableRipple
                      disableElevation
                      sx={FilterStyles().checkBoxStyle}
                      checked={practitionerId.includes(Number(item.employeeId))}
                      onChange={(event) => handleCheckboxChange(event, item?.employeeId, item?.fName)}
                    />
                  }
                  label={item?.firstName + " " + item?.lastName}
                />
              );
            }
          })}
        </FormGroup>
      </Box>
    );
  };

  return (
    <>
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={FilterStyles().boxContentStyle}>
            <Box sx={FilterStyles().boxContentChildStyle}>
              <Box sx={AppointmentStyles().titleCloseBoxAppointment}>
                <Box>
                  <Typography sx={FilterStyles().profileTypography}>{locales[language].PROVIDER}</Typography>
                  <Typography variant="caption" sx={FilterStyles().profileDesc}>
                    {locales[language].PROVIDER_CAPTION}
                  </Typography>
                </Box>
                <IconButton
                  aria-label="close"
                  color="inherit"
                  onClick={handleClose}
                  sx={FilterStyles().practitionerIconClose}
                >
                  <Close sx={AppointmentStyles().appointmentClose} />
                </IconButton>
              </Box>
            </Box>
            <Box>
              <SearchInput
                placeholder={locales[language].SEARCH.concat(" ", locales[language].PROVIDER)}
                label={locales[language].SEARCH.concat(" ", locales[language].PROVIDER)}
                onChange={(e) => setSearchParam(e.target.value)}
                sx={FilterStyles().searchBar}
              />
            </Box>
            <Box sx={FilterStyles().customerIdContainer}>
              <Controller
                control={control}
                name={""}
                render={({ field }) => (
                  <Box sx={{ display: "flex" }}>
                    {male.length > 0 && getRadioOptions(male, PRACTITIONER_TYPES.MALE_LABEL, field)}
                    {female.length > 0 && getRadioOptions(female, PRACTITIONER_TYPES.FEMALE_LABEL, field)}
                    {nonBinary.length > 0 && getRadioOptions(nonBinary, PRACTITIONER_TYPES.NON_BINARY_LABEL, field)}
                  </Box>
                )}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default PractitionerTab;
