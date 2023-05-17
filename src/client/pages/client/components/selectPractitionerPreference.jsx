import {
  Autocomplete,
  Button,
  Box,
  FormControl,
  Radio,
  TextField,
  Typography,
  RadioGroup,
  InputAdornment
} from "@mui/material";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import SearchIcon from "@mui/icons-material/Search";
import { find as _find, findIndex as _findIndex } from "lodash";

const SelectPractitionerPreference = ({ groupwisePractitioners, setFormSelected, handleClose, setLoading }) => {
  console.log("🖖 ~ file: SelectPractitionerPreference ~ groupwisePractitioners:", groupwisePractitioners);

  const [selectedPractitioner, setSelectedPractitioner] = useState([]);

  // RETURNS GROUPWISE BUTTONS
  const getCurrentGroupButtons = () => {
    return (
      groupwisePractitioners &&
      groupwisePractitioners.map((group) => (
        <Button
          key={group.id}
          variant={currentGroupID === group.id ? "contained" : "outlined"}
          sx={{ marginRight: "8px" }}
          onClick={() => handleSetCurrentGroupData(group.id)}
        >
          {group.serviceGroupName}
        </Button>
      ))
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
  // const [selectedPractitioner, setSelectedPractitioner] = useState([{ groupID: 1, practID: "Justin" }]);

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
        setSelectedPractitioner((prevState) => [...prevState, { groupID: currentGroupID, practID: anyCheckVal }]);
      } else {
        const newSelectedPractitioner = [...selectedPractitioner];
        newSelectedPractitioner[currIndex].practID = anyCheckVal;
        setSelectedPractitioner(newSelectedPractitioner);
      }

      // setFormSelected((prevState) => ({
      //   ...prevState,
      //   practitioner: [...prevState.practitioner, {groupID: 1, }]
      // }));
    } else {
      const currIndex = _findIndex(selectedPractitioner, { groupID: currentGroupID });
      selectedPractitioner[currIndex].practID = null;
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
  const handlePractSelect = (practID) => {
    // console.log("🖖 ~ file: selectPractitionerPreference.jsx:75 ~ handlePractSelect ~ practID:", selectedPractitioner);
    // console.log("🖖 ~ file: selectPractitionerPreference.jsx:752:", currentGroupID, practID);

    const fdt = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    // console.log("🖖 ~ file: selectPractitionerPreference.jsx:87 ~ handlePractSelect ~ fdt:", fdt);
    if (fdt === -1) {
      setSelectedPractitioner((prevState) => [...prevState, { groupID: currentGroupID, practID }]);
      // console.log("not found");
    } else {
      const newSelectedPractitioner = [...selectedPractitioner];
      newSelectedPractitioner[fdt].practID = practID;
      setSelectedPractitioner(newSelectedPractitioner);
      // console.log("found here index", fdt, selectedPractitioner[fdt]);
    }
  };

  const getCurrentSelectedPract = () => {
    const fdt = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    return fdt > -1 ? selectedPractitioner[fdt].practID : null;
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
