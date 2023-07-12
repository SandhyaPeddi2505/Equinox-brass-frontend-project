import React, { useState } from "react";
import { Grid, Box, Typography, FormControlLabel, FormControl, Radio, RadioGroup } from "@mui/material";
import CalendarStyles from "../../../calendarStyleConstants";
import AppointmentStyles from "../../../../appointment/AppointmentStyleConstants";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { Controller, useForm } from "react-hook-form";
import { PRACTITIONER_TYPES } from "@config/app-config";
import SearchInput from "@pages/appointment/components/searchInput";
import { isEmpty } from "lodash";

const PractitionerTab = (props) => {
  const { practitionerId, setPractitionerId, practitioner } = props;
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [searchParam, setSearchParam] = useState("");
  const { control } = useForm();

  const male = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.MALE);
  const female = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.FEMALE);
  const nonBinary = practitioner && practitioner?.filter((item) => item?.gender === PRACTITIONER_TYPES.NA);

  const handleRadioChange = (id) => {
    const pId = parseInt(id);
    if (pId) {
      setPractitionerId(pId);
    }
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
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="Any"
            name="radio-buttons-group"
            value={practitionerId}
            onChange={(e) => handleRadioChange(e.target.value)}
          >
            {!isEmpty(data) &&
              data.map((item, key) => {
                if (
                  searchParam
                    ? item.trainerFirstName.toLowerCase().includes(searchParam.toLowerCase()) ||
                      item.trainerLastName.toLowerCase().includes(searchParam.toLowerCase())
                    : true
                ) {
                  return (
                    <>
                      <FormControlLabel
                        key={key}
                        value={item.practitionerId}
                        control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                        label={item.trainerFirstName + " " + item.trainerLastName}
                        checked={item.practitionerId === practitionerId}
                      />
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
      <Grid container spacing={4}>
        <Grid item lg={12} md={12}>
          <Box sx={CalendarStyles().boxContentStyle}>
            <Box sx={CalendarStyles().boxContentChildStyle}>
              <Typography sx={CalendarStyles().profileTypography}>{locales[language].PROVIDER}</Typography>
              <Typography variant="caption">{locales[language].PROVIDER_CAPTION}</Typography>
            </Box>
            <Box>
              <SearchInput
                placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
                label={locales[language].SEARCH}
                onChange={(e) => setSearchParam(e.target.value)}
              />
            </Box>
            <Box sx={CalendarStyles().customerIdContainer}>
              <Controller
                control={control}
                name={""}
                render={({ field }) => (
                  <Box sx={{ display: "flex" }}>
                    {male && getRadioOptions(male, PRACTITIONER_TYPES.MALE_LABEL, field)}
                    {female && getRadioOptions(female, PRACTITIONER_TYPES.FEMALE_LABEL, field)}
                    {nonBinary && getRadioOptions(nonBinary, PRACTITIONER_TYPES.NON_BINARY_LABEL, field)}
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
