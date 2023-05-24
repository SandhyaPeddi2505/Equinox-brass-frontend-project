import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";

import AppointmentStyles from "../AppointmentStyleConstants";
import Icons from "@assets/images/icons";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import ServicePackagesIcon from "@assets/images/svg/servicePackagesIcon.svg";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import SkinCareIcon from "@assets/images/svg/skinCareIcon.svg";
import { locales } from "@translations";
import { tabsClasses } from "@mui/material/Tabs";
import { useSelector } from "react-redux";

const SelectServices = () => {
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
            marginBottom: "13px",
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
      <TextField
        size="small"
        fullWidth
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        sx={{ justifyContent: "end", width: "32%" }}
        label={locales[language].SEARCH}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />
      <Button sx={AppointmentStyles().servicePackageButton}>
        <Typography sx={{ marginRight: "15px" }}>Service Packages </Typography>
        <img src={ServicePackagesIcon} />
      </Button>
      <Grid container sx={{ marginTop: "40px" }}>
        <Grid item lg={6}>
          <Box sx={{ marginBottom: "24px" }}>{getCurrentGroupButtons()}</Box>
          <Typography sx={AppointmentStyles().checkBoxTitle}>BodyWork</Typography>
          <FormControl>
            <Box sx={{ display: "flex" }}>
              <FormControlLabel
                control={<Checkbox name="Bodywork 50 Min" sx={AppointmentStyles().checkBoxStyle} />}
                label="Bodywork 50 Min"
                sx={AppointmentStyles().checkBoxLabel}
              />{" "}
              <Tooltip
                title="This service is part of one of your packages!"
                arrow
                placement="right"
                size="lg"
                variant="outline"
                color=""
              >
                <img src={ServiceToolTipIcon} />
              </Tooltip>
            </Box>
            <FormControlLabel
              control={<Checkbox name="Bodywork 80 Min" sx={AppointmentStyles().checkBoxStyle} />}
              label="Bodywork 80 Min"
              sx={AppointmentStyles().checkBoxLabel}
            />
            <FormControlLabel
              control={<Checkbox name="Master Therapist 110 Min" sx={AppointmentStyles().checkBoxStyle} />}
              label="Master Therapist 110 Min"
              sx={AppointmentStyles().checkBoxLabel}
            />
            <FormControlLabel
              control={<Checkbox name="Prenatal Bodywork 50 min" sx={AppointmentStyles().checkBoxStyle} />}
              label="Prenatal Bodywork 50 min"
              sx={AppointmentStyles().checkBoxLabel}
            />
            <FormControlLabel
              control={<Checkbox name="Prenatal Bodywork 50 min" sx={AppointmentStyles().checkBoxStyle} />}
              label="Prenatal Bodywork 50 min"
              sx={AppointmentStyles().checkBoxLabel}
            />
          </FormControl>
        </Grid>
        <Divider orientation="vertical" flexItem></Divider>
        <Grid item lg={4}>
          <Typography sx={AppointmentStyles().yourSelection}>Your Selection</Typography>
          <Typography sx={AppointmentStyles().yourSelectionDesc}>Please select service to continue.</Typography>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SelectServices;
