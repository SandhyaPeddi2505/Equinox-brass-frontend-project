import { Autocomplete, Button, Box, FormControl, Radio, TextField, Typography, RadioGroup } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import { find as _find } from "lodash";

const SelectPractitionerPreference = ({ groupwisePractitioners, setFormSelected, handleClose, setLoading }) => {
  console.log("🖖 ~ file: SelectPractitionerPreference ~ groupwisePractitioners:", groupwisePractitioners);

  // RETURNS GROUPWISE BUTTONS
  const getCurrentGroupButtons = () => {
    return (
      groupwisePractitioners &&
      groupwisePractitioners.map((group) => (
        <Button
          key={group.id}
          variant="outlined"
          sx={{ marginRight: "8px" }}
          onClick={() => handleSetCurrentGroupData(group.id)}
        >
          {group.serviceGroupName}
        </Button>
      ))
    );
  };

  const handleSetCurrentGroupData = (groupID) => {
    console.log("🖖 ~ file: selectPractitionerPreference.jsx:26 ~ handleSetCurrentGroupData ~ groupID:", groupID);
    const cgd = _find(groupwisePractitioners, { id: groupID });
    setCurrentGroupData(cgd);
  };

  const [currentGroupID, setCurrentGroupID] = useState();
  // ACCORDING CURRENT GROUP ID, GET/SET GROUPWISE PRACT DATA
  const [currentGroupData, setCurrentGroupData] = useState();
  const [selectedPractitioner, setSelectedPractitioner] = useState([]);

  // AT PAGE LOAD SET FIRST GROUP ID AS CURRENT SELECTED GROUP ID
  useEffect(() => {
    setCurrentGroupID(groupwisePractitioners && groupwisePractitioners[0].id);
  }, [groupwisePractitioners]);

  // SET CURRENT GROUP DATA TO LOOP THROUGH
  useEffect(() => {
    handleSetCurrentGroupData(currentGroupID);
  }, [currentGroupID]);

  useEffect(() => {
    console.log(
      "🖖 ~ file: selectPractitionerPreference.jsx:32 ~ SelectPractitionerPreference ~ currentGroupData:",
      currentGroupData
    );
  }, [currentGroupData]);

  // useEffect(() => {
  //   console.log("Selected Group", selectedGroup);
  // }, [selectedGroup]);

  // ANY PRACTITIONER CHECKED FOR CURRENT GROUP
  const handleAnyPractCheck = (e) => {
    if (e.target.checked) {
      // setFormSelected((prevState) => ({
      //   ...prevState,
      //   practitioner: [...prevState.practitioner, {groupID: 1, }]
      // }));
    }
    console.log("🖖 ~ file: selectPractitionerPreference.jsx:19 ~ handleAnyPractCheck ~ e.target:", e);
  };

  useEffect(() => {
    console.log("pract selected", selectedPractitioner);
  }, [selectedPractitioner]);

  // ON PACTITIONER RADIO SELECTED
  const handlePractSelect = (practID) => {
    console.log(
      "🖖 ~ file: selectPractitionerPreference.jsx:75 ~ handlePractSelect ~ practID:",
      practID,
      selectedPractitioner,
      currentGroupID
    );

    if (!_find(selectedPractitioner, { groupID: currentGroupID })) {
      console.log("Pract not present");
      setSelectedPractitioner((prevState) => [...prevState, { groupID: currentGroupID, practID }]);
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
        <Autocomplete
          id="disabled-options-demo"
          sx={{ width: 180, marginRight: "12px" }}
          renderInput={(params) => <TextField {...params} label="Search Practitioner" />}
        />
        <Box my="34px">{getCurrentGroupButtons()}</Box>
        <FormGroup>
          <FormControlLabel control={<Checkbox onChange={handleAnyPractCheck} />} label="Any Practitioner" />
        </FormGroup>
        <Box sx={{ display: "flex" }}>
          <Box sx={{ mr: "26px" }}>
            <Typography variant="h6">Male Practitioner</Typography>
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="malePract"
              onChange={(e, v) => {
                console.log("raio", e, v);
                handlePractSelect(v);
                // get current group id, and set it to prop function
              }}
            >
              <FormControlLabel value="Any M" control={<Radio />} label="Any" />
              {currentGroupData &&
                currentGroupData.practitioners?.map((pract) => {
                  return (
                    pract.gender === "male" && (
                      <FormControlLabel key={pract.id} value={pract.name} control={<Radio />} label={pract.name} />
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
              onChange={(e, v) => {
                console.log("raio", e, v);
                // get current group id, and set it to prop function
              }}
            >
              <FormControlLabel value="Any F" control={<Radio />} label="Any" />
              {currentGroupData &&
                currentGroupData?.practitioners?.map((pract) => {
                  return (
                    pract.gender === "female" && (
                      <FormControlLabel key={pract.id} value={pract.name} control={<Radio />} label={pract.name} />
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
