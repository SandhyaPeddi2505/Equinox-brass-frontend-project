import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  InputAdornment,
  Radio,
  RadioGroup,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";

import AppointmentStyles from "../AppointmentStyleConstants";
import Icons from "@assets/images/icons";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import SkinCareIcon from "@assets/images/svg/skinCareIcon.svg";
import { locales } from "@translations";
import { tabsClasses } from "@mui/material/Tabs";
import { useSelector } from "react-redux";

const SelectPractitioner = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const getCurrentGroupButtons = () => {
    return (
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
            margin: "13px",
            borderRadius: "50%",
            backgroundColor: "#8C71DF",
            "&.Mui-disabled": { opacity: 0 }
          }
        }}
      >
        (
        <Tab
          icon={
            <Box sx={AppointmentStyles().tabsButton}>
              <img src={SkinCareIcon} alt="no-icon" style={{ marginLeft: "15px" }} />
              <Typography variant="body2" sx={AppointmentStyles().tabsTypography}>
                SkinCare
              </Typography>
            </Box>
          }
        ></Tab>
        );
      </Tabs>
    );
  };
  return (
    <Box sx={{ marginLeft: "60px" }}>
      <Typography sx={AppointmentStyles().dialogTitle}>
        {locales[language].SELECT.concat(" ", locales[language].PRACTITIONER, " ", locales[language].PREFERENCE)}
      </Typography>
      <Typography sx={AppointmentStyles().dialogTitleDesc}>
        {locales[language].PLEASE.concat(
          " ",
          locales[language].SELECT,
          " ",
          locales[language].PRACTITIONER,
          " ",
          locales[language].TO_CONTINUE
        )}
      </Typography>
      <TextField
        size="small"
        fullWidth
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        sx={{ justifyContent: "end", width: "75%" }}
        label={locales[language].SEARCH}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />
      <Box sx={{ marginTop: "45px" }}>{getCurrentGroupButtons()}</Box>
      <FormGroup sx={{ marginTop: "18px", marginBottom: "18px" }}>
        <FormControlLabel
          sx={AppointmentStyles().anyPractitioner}
          control={<Checkbox sx={AppointmentStyles().checkBoxStyle} />}
          value=""
          label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
        />
      </FormGroup>
      <Box sx={{ display: "flex" }}>
        <Box sx={{ marginRight: "50px" }}>
          <Typography sx={AppointmentStyles().checkBoxTitle}>
            {locales[language].MALE.concat(" ", locales[language].PRACTITIONER)}
          </Typography>
          <FormControl>
            <RadioGroup aria-labelledby="demo-radio-buttons-group-label" defaultValue="Any" name="radio-buttons-group">
              <FormControlLabel value="Any" control={<Radio sx={AppointmentStyles().checkBoxStyle} />} label="Any" />
              <FormControlLabel
                value="Shane"
                control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                label="Shane"
              />
              <FormControlLabel
                value="Martin"
                control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                label="Martin"
              />
              <FormControlLabel value="Kim" control={<Radio sx={AppointmentStyles().checkBoxStyle} />} label="Kim" />
              <FormControlLabel
                value="Justin"
                control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                label="Justin"
              />
            </RadioGroup>
          </FormControl>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography sx={AppointmentStyles().checkBoxTitle}>
            {locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)}
          </Typography>
          <FormControl>
            <RadioGroup aria-labelledby="demo-radio-buttons-group-label" defaultValue="Any" name="radio-buttons-group">
              <FormControlLabel value="Any" control={<Radio sx={AppointmentStyles().checkBoxStyle} />} label="Any" />
              <FormControlLabel value="Jane" control={<Radio sx={AppointmentStyles().checkBoxStyle} />} label="Jane" />
              <FormControlLabel
                value="Kristin"
                control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                label="Kristin"
              />
              <FormControlLabel
                value="Alexandra"
                control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                label="Alexandra"
              />
              <FormControlLabel
                value="Olivia"
                control={<Radio sx={AppointmentStyles().checkBoxStyle} />}
                label="Olivia"
              />
            </RadioGroup>
          </FormControl>
        </Box>
      </Box>
    </Box>
  );
};

export default SelectPractitioner;
