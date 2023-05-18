import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Autocomplete,
  Button,
  Box,
  FormControl,
  Radio,
  TextField,
  Typography,
  RadioGroup,
  InputAdornment,
  Tabs,
  Tab
} from "@mui/material";
import { tabsClasses } from "@mui/material/Tabs";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import SearchIcon from "@mui/icons-material/Search";
import Icons from "@assets/images/icons";
import { find as _find, findIndex as _findIndex } from "lodash";
import ClientStyles from "../ClientStyleConstants";

import { locales } from "@translations";

const SelectPractitionerPreference = ({
  groupwisePractitioners,
  setFormSelected,
  handleClose,
  setLoading,
  formEditMode,
  preferredData
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedPractitioner, setSelectedPractitioner] = useState([]);

  useEffect(() => {
    if (formEditMode && preferredData) setSelectedPractitioner(preferredData);
  }, []);

  // RETURNS GROUPWISE BUTTONS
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
        {groupwisePractitioners &&
          groupwisePractitioners.map((group) => {
            const icon = _find(Icons, { name: group.serviceGroupName.toLowerCase() });
            // {
            /* <Button
                key={group.id}
                variant={currentGroupID === group.id ? "contained" : "outlined"}
                sx={{ marginRight: "8px" }}
                
              >
                <img src={icon.url} alt="scheduler-icon" width="24" height="24" />
                {group.serviceGroupName}
              </Button> */
            // }
            return (
              <Tab
                key={group.id}
                onClick={() => handleSetCurrentGroupData(group.id)}
                sx={
                  currentGroupID === group.id ? ClientStyles().activeServiceGroup : ClientStyles().deactiveServiceGroup
                }
                icon={
                  <Box sx={{ display: "flex" }}>
                    <img src={icon.url} alt="no-icon" style={{ marginLeft: "15px" }} />
                    <Typography
                      variant="body2"
                      sx={{ paddingLeft: "8px", paddingRight: "8px", fontWeight: "bold", marginTop: "2px" }}
                    >
                      {group.serviceGroupName}
                    </Typography>
                  </Box>
                }
              ></Tab>
            );
          })}
      </Tabs>
    );
  };

  const [currentGroupData, setCurrentGroupData] = useState();

  const handleSetCurrentGroupData = (groupID) => {
    const cgd = _find(groupwisePractitioners, { id: groupID });
    setCurrentGroupData(cgd);
    setCurrentGroupID(groupID);
  };

  useEffect(() => {}, [currentGroupData]);

  const [currentGroupID, setCurrentGroupID] = useState();
  // ACCORDING CURRENT GROUP ID, GET/SET GROUPWISE PRACT DATA

  // AT PAGE LOAD SET FIRST GROUP ID AS CURRENT SELECTED GROUP ID
  useEffect(() => {
    setCurrentGroupID(groupwisePractitioners && groupwisePractitioners[0].id);
  }, [groupwisePractitioners]);

  // SET CURRENT GROUP DATA TO LOOP THROUGH
  useEffect(() => {
    if (currentGroupID) handleSetCurrentGroupData(currentGroupID);
  }, [currentGroupID]);

  // ANY PRACTITIONER CHECKED FOR CURRENT GROUP
  const handleAnyPractCheck = (e) => {
    if (e.target.checked) {
      const anyCheckVal = e.target.value;

      const currIndex = _findIndex(selectedPractitioner, { groupID: currentGroupID });
      if (currIndex == -1) {
        // DOSE NOT EXISTS
        setSelectedPractitioner((prevState) => [
          ...prevState,
          { groupID: currentGroupID, practitionerID: anyCheckVal }
        ]);
      } else {
        const newSelectedPractitioner = [...selectedPractitioner];
        newSelectedPractitioner[currIndex].practitionerID = anyCheckVal;
        setSelectedPractitioner(newSelectedPractitioner);
      }
    } else {
      const currIndex = _findIndex(selectedPractitioner, { groupID: currentGroupID });
      selectedPractitioner[currIndex].practitionerID = null;
      setSelectedPractitioner((selPract) => selPract.map((sp, i) => {}));
    }
  };

  useEffect(() => {
    setFormSelected((prevState) => ({
      ...prevState,
      practitioners: selectedPractitioner
    }));
  }, [selectedPractitioner]);

  // ON PACTITIONER RADIO SELECTED
  const handlePractSelect = (practitionerID) => {
    const fdt = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    if (fdt === -1) {
      setSelectedPractitioner((prevState) => [...prevState, { groupID: currentGroupID, practitionerID }]);
    } else {
      const newSelectedPractitioner = [...selectedPractitioner];
      newSelectedPractitioner[fdt].practitionerID = practitionerID;
      setSelectedPractitioner(newSelectedPractitioner);
    }
  };

  const getCurrentSelectedPract = () => {
    const fdt = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    return fdt > -1 ? selectedPractitioner[fdt].practitionerID : null;
  };

  const searchPractitoner = (e) => {
    if (e) {
      const searchVal = e.target.value.toLowerCase();
      const currGrpPracts = currentGroupData.practitioners;

      //  IF SEARCBOX IS BLANK
      if (!searchVal.length) handleSetCurrentGroupData(currentGroupID);
      else {
        const newFilteredList = currGrpPracts.filter((pract) => pract.name.toLowerCase().includes(searchVal));

        setCurrentGroupData((prevData) => ({ ...prevData, practitioners: newFilteredList }));
      }
    }
  };

  return (
    <Box sx={{ m: 4 }}>
      <Typography variant="h6" sx={{ marginBottom: "16px" }}>
        Select Practitioner Preference
      </Typography>
      <Typography variant="body2" sx={{ marginBottom: "16px" }}>
        Please select Practitioner Preferences to continue
      </Typography>
      <TextField
        size="small"
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        sx={{ justifyContent: "end", width: "350px" }}
        label="Search"
        onChange={searchPractitoner}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />
      <Box my="34px">{getCurrentGroupButtons()}</Box>
      <FormGroup my="20px">
        <FormControlLabel
          control={<Checkbox onChange={handleAnyPractCheck} />}
          value={`any_pract_${currentGroupID}`}
          checked={`any_pract_${currentGroupID}` == getCurrentSelectedPract()}
          label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
        />
      </FormGroup>
      <Box sx={{ display: "flex" }}>
        <Box sx={{ mr: "26px" }}>
          <Typography variant="h6">{locales[language].MALE.concat(" ", locales[language].PRACTITIONER)}</Typography>
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="malePract"
            disabled={true}
            value={getCurrentSelectedPract()}
            onChange={(e, v) => handlePractSelect(v)}
          >
            <FormControlLabel value="any_pract_male" control={<Radio />} label={locales[language].ANY} />
            {currentGroupData &&
              currentGroupData.practitioners?.map((pract) => {
                return (
                  pract.gender === locales[language].MALE.toLowerCase() && (
                    <FormControlLabel key={pract.id} value={pract.id} control={<Radio />} label={pract.name} />
                  )
                );
              })}
          </RadioGroup>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography variant="h6">{locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)}</Typography>
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="femalePract"
            value={getCurrentSelectedPract()}
            onChange={(e, v) => handlePractSelect(v)}
          >
            <FormControlLabel value="any_pract_female" control={<Radio />} label={locales[language].ANY} />
            {currentGroupData &&
              currentGroupData?.practitioners?.map((pract) => {
                return (
                  pract.gender === locales[language].FEMALE.toLowerCase() && (
                    <FormControlLabel key={pract.id} value={pract.id} control={<Radio />} label={pract.name} />
                  )
                );
              })}
          </RadioGroup>
        </Box>
      </Box>
    </Box>
  );
};

export default SelectPractitionerPreference;
