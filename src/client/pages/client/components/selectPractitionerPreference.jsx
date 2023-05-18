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

const SelectPractitionerPreference = ({
  groupwisePractitioners,
  setFormSelected,
  handleClose,
  setLoading,
  formEditMode,
  preferredData
}) => {
  console.log("🖖 ~ file: SelectPractitionerPreference ~ groupwisePractitioners:", preferredData);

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
        scrollButtons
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
            // console.log(
            //   "🖖 ~ file: selectPractitionerPreference.jsx:45 ~ groupwisePractitioners.map ~ icon:",
            //   icon,
            //   group.serviceGroupName
            // );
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
    console.log(
      "🖖 ~ file: selectPractitionerPreference.jsx:26 ~ handleSetCurrentGroupData ~ groupID:",
      groupID,
      selectedPractitioner
    );
    const cgd = _find(groupwisePractitioners, { id: groupID });
    setCurrentGroupData(cgd);
    console.log("🖖 ~ file: selectPractitionerPreference.jsx:43 ~ handleSetCurrentGroupData ~ cgd:", cgd);
    setCurrentGroupID(groupID);
  };

  useEffect(() => {
    console.log(
      "🖖 ~ file: selectPractitionerPreference.jsx:32 ~ SelectPractitionerPreference ~ currentGroupData:",
      currentGroupData
    );
  }, [currentGroupData]);

  const [currentGroupID, setCurrentGroupID] = useState();
  // ACCORDING CURRENT GROUP ID, GET/SET GROUPWISE PRACT DATA
  // const [selectedPractitioner, setSelectedPractitioner] = useState([{ groupID: 1, practitionerID: "Justin" }]);

  // AT PAGE LOAD SET FIRST GROUP ID AS CURRENT SELECTED GROUP ID
  useEffect(() => {
    setCurrentGroupID(groupwisePractitioners && groupwisePractitioners[0].id);
    console.log("grppract dependency", groupwisePractitioners, groupwisePractitioners[0].id);
  }, [groupwisePractitioners]);

  // SET CURRENT GROUP DATA TO LOOP THROUGH
  useEffect(() => {
    if (currentGroupID) handleSetCurrentGroupData(currentGroupID);
    console.log("called this", currentGroupID);
  }, [currentGroupID]);

  // useEffect(() => {
  //   console.log("Selected Group", selectedGroup);
  // }, [selectedGroup]);

  // ANY PRACTITIONER CHECKED FOR CURRENT GROUP
  const handleAnyPractCheck = (e) => {
    if (e.target.checked) {
      console.log("e.target.value", e.target.value);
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

      // setFormSelected((prevState) => ({
      //   ...prevState,
      //   practitioner: [...prevState.practitioner, {groupID: 1, }]
      // }));
    } else {
      const currIndex = _findIndex(selectedPractitioner, { groupID: currentGroupID });
      selectedPractitioner[currIndex].practitionerID = null;
      setSelectedPractitioner((selPract) => selPract.map((sp, i) => {}));
      console.log("🖖 ~ file: selectPractitionerPreference.jsx:92 ~ handleAnyPractCheck ~ currIndex:", currIndex);
    }
  };

  useEffect(() => {
    console.log("pract selected", selectedPractitioner);

    setFormSelected((prevState) => ({
      ...prevState,
      // practitioners: [...prevState.practitioners, ]
      practitioners: selectedPractitioner
    }));
  }, [selectedPractitioner]);

  // ON PACTITIONER RADIO SELECTED
  const handlePractSelect = (practitionerID) => {
    // console.log("🖖 ~ file: selectPractitionerPreference.jsx:75 ~ handlePractSelect ~ practitionerID:", selectedPractitioner);
    // console.log("🖖 ~ file: selectPractitionerPreference.jsx:752:", currentGroupID, practitionerID);

    const fdt = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    // console.log("🖖 ~ file: selectPractitionerPreference.jsx:87 ~ handlePractSelect ~ fdt:", fdt);
    if (fdt === -1) {
      setSelectedPractitioner((prevState) => [...prevState, { groupID: currentGroupID, practitionerID }]);
      // console.log("not found");
    } else {
      const newSelectedPractitioner = [...selectedPractitioner];
      newSelectedPractitioner[fdt].practitionerID = practitionerID;
      setSelectedPractitioner(newSelectedPractitioner);
      // console.log("found here index", fdt, selectedPractitioner[fdt]);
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
      if (!searchVal.length) {
        console.log("search cleared", currGrpPracts, groupwisePractitioners);
        handleSetCurrentGroupData(currentGroupID);
        // return;
        // newFilteredList.push(currGrpPracts);
        // Note: get oroginal practitoner data of current practitioners and set
      } else {
        const newFilteredList = [];

        currGrpPracts.map((pract) => {
          if (pract.name.toLowerCase().includes(searchVal)) {
            newFilteredList.push(pract);
          }
        });

        setCurrentGroupData((prevData) => ({ ...prevData, practitioners: newFilteredList }));
      }

      // console.log(
      //   "🖖 ~ file: selectPractitionerPreference.jsx:143 ~ searchPractitoner ~ newFilteredList:",
      //   newFilteredList,
      //   currentGroupData
      // );
    }
  };

  return (
    <>
      <Box sx={{ m: 4 }}>
        <Typography variant="h6" sx={{ marginBottom: "16px" }}>
          Select Practitioner Preference
        </Typography>
        <Typography variant="body2" sx={{ marginBottom: "16px" }}>
          Please select Practitioner Preferences to continue
        </Typography>
        <TextField
          size="small"
          placeholder="Search practitioner"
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
            label="Any Practitioner"
          />
        </FormGroup>
        <Box sx={{ display: "flex" }}>
          <Box sx={{ mr: "26px" }}>
            <Typography variant="h6">Male Practitioner</Typography>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="malePract"
              disabled={true}
              value={getCurrentSelectedPract()}
              onChange={(e, v) => handlePractSelect(v)}
            >
              <FormControlLabel value="any_pract_male" control={<Radio />} label="Any" />
              {currentGroupData &&
                currentGroupData.practitioners?.map((pract) => {
                  return (
                    pract.gender === "male" && (
                      <FormControlLabel key={pract.id} value={pract.id} control={<Radio />} label={pract.name} />
                    )
                  );
                })}
            </RadioGroup>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography variant="h6">Female Practitioner</Typography>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="femalePract"
              value={getCurrentSelectedPract()}
              onChange={(e, v) => handlePractSelect(v)}
            >
              <FormControlLabel value="any_pract_female" control={<Radio />} label="Any" />
              {currentGroupData &&
                currentGroupData?.practitioners?.map((pract) => {
                  return (
                    pract.gender === "female" && (
                      <FormControlLabel key={pract.id} value={pract.id} control={<Radio />} label={pract.name} />
                    )
                  );
                })}
            </RadioGroup>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SelectPractitionerPreference;
