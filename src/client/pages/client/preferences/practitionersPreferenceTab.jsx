import { Box, InputAdornment, Radio, RadioGroup, Tab, Tabs, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { find as _find, findIndex as _findIndex, first as _first } from "lodash";
import { useSelector, useDispatch } from "react-redux";
import Checkbox from "@mui/material/Checkbox";
import ClientStyles from "../ClientStyleConstants";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Icons from "@assets/images/icons";
import SearchIcon from "@mui/icons-material/Search";
import { locales } from "@translations";
import { tabsClasses } from "@mui/material/Tabs";
import { getPrefFormData } from "@redux/slices/client/preferences.slice";
import { PRACTITIONER_TYPES } from "@config/app-config";

const SelectPractitionerPreference = ({
  setFormSelected,
  handleClose,
  setLoading,
  formEditMode,
  preferredData,
  formSelected
}) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [selectedPractitioner, setSelectedPractitioner] = useState([]);
  const [groupwisePractitioners, setGroupwisePractitioners] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (formEditMode && preferredData) setSelectedPractitioner(preferredData);
    dispatch(getPrefFormData(formSelected?.locationID))
      .unwrap()
      .then((resp) => {
        setGroupwisePractitioners(resp.data);
      });
  }, []);

  // RETURNS GROUPWISE BUTTONS
  const getCurrentGroupButtons = () => {
    return (
      <Tabs
        value={false}
        variant="scrollable"
        aria-label="visible arrows tabs example"
        sx={{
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

            return (
              <Tab
                key={group.id}
                onClick={() => handleSetCurrentGroupData(group.id)}
                sx={
                  currentGroupID === group.id ? ClientStyles().activeServiceGroup : ClientStyles().deactiveServiceGroup
                }
                icon={
                  <Box sx={{ display: "flex" }}>
                    {icon?.url && <img src={icon?.url} alt="no-icon" style={{ marginLeft: "15px" }} />}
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

  useEffect(() => {
    return () => {
      setCurrentGroupData(null);
    };
  }, []);

  const [searchValue, setSerachValue] = useState("");
  const [grpId, setGrpId] = useState();

  useEffect(() => {
    setSerachValue("");
  }, [grpId]);

  const handleSetCurrentGroupData = (groupID) => {
    setGrpId(groupID);
    const cgd = _find(groupwisePractitioners, { id: groupID });
    setCurrentGroupData(cgd);
    setCurrentGroupID(groupID);
  };

  const [currentGroupID, setCurrentGroupID] = useState();
  // ACCORDING CURRENT GROUP ID, GET/SET GROUPWISE PRACT DATA

  // AT PAGE LOAD SET FIRST GROUP ID AS CURRENT SELECTED GROUP ID
  useEffect(() => {
    setCurrentGroupID(groupwisePractitioners.length && _first(groupwisePractitioners)?.id);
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
      const newSelectedPractitioner = [...selectedPractitioner];
      newSelectedPractitioner[currIndex].practitionerID = null;
      setSelectedPractitioner(newSelectedPractitioner);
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
    const dataIndex = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    if (dataIndex === -1) {
      setSelectedPractitioner((prevState) => [...prevState, { groupID: currentGroupID, practitionerID }]);
    } else {
      const newSelectedPractitioner = [...selectedPractitioner];
      newSelectedPractitioner[dataIndex].practitionerID = practitionerID;
      setSelectedPractitioner(newSelectedPractitioner);
    }
  };

  const getCurrentSelectedPract = () => {
    const dataIndex = _findIndex(selectedPractitioner, { groupID: currentGroupID });
    const a = dataIndex > -1 ? selectedPractitioner[dataIndex].practitionerID : null;
    return dataIndex > -1 ? selectedPractitioner[dataIndex].practitionerID : null;
  };

  const searchPractitoner = (e) => {
    setSerachValue(e.target.value);
    if (e) {
      const searchVal = e.target.value.toLowerCase();
      const currGrpPracts = currentGroupData.practitioners;

      //  IF SEARCBOX IS BLANK
      if (!searchVal.length) handleSetCurrentGroupData(currentGroupID);
      else {
        const newFilteredList = currGrpPracts.filter(
          (pract) =>
            pract.firstName.toLowerCase().includes(searchVal) || pract.lastName.toLowerCase().includes(searchVal)
        );

        setCurrentGroupData((prevData) => ({ ...prevData, practitioners: newFilteredList }));
      }
    }
  };

  return (
    <Box sx={{ marginLeft: "60px" }}>
      <Typography sx={ClientStyles().preferenceDialogTitle}>
        {locales[language].SELECT.concat(" ", locales[language].PRACTITIONER, " ", locales[language].PREFERENCE)}
      </Typography>
      <Typography sx={ClientStyles().selectPractitionerDesc}>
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
        value={searchValue}
        placeholder={locales[language].SEARCH.concat(" ", locales[language].PRACTITIONER)}
        sx={{ justifyContent: "end", width: "75%" }}
        label={locales[language].SEARCH}
        onChange={searchPractitoner}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          )
        }}
      />
      <Box sx={{ marginTop: "45px" }}>{getCurrentGroupButtons()}</Box>
      {currentGroupData && currentGroupData?.practitioners?.length > 0 ? (
        <Box>
          <FormGroup sx={{ marginTop: "18px", marginBottom: "18px" }}>
            <FormControlLabel
              sx={ClientStyles().anyPractitioner}
              control={<Checkbox onChange={handleAnyPractCheck} sx={ClientStyles().checkBoxStyle} />}
              value="ANY"
              checked={getCurrentSelectedPract() === "ANY"}
              label={locales[language].ANY.concat(" ", locales[language].PRACTITIONER)}
            />
          </FormGroup>
          <Box sx={{ display: "flex" }}>
            <Box sx={{ marginRight: "50px" }}>
              <Typography sx={ClientStyles().radioGroupTitle}>
                {locales[language].MALE.concat(" ", locales[language].PRACTITIONER)}
              </Typography>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="malePract"
                disabled={true}
                value={getCurrentSelectedPract()}
                onChange={(e, v) => handlePractSelect(v)}
                sx={ClientStyles().preferenceRadioLabel}
              >
                <FormControlLabel
                  value="ANY_MALE"
                  control={<Radio sx={ClientStyles().radioButtonStyle} />}
                  label={locales[language].ANY}
                />
                {currentGroupData &&
                  currentGroupData.practitioners?.map((pract) => {
                    return (
                      pract?.gender?.toLowerCase() === PRACTITIONER_TYPES.MALE?.toLowerCase() && (
                        <FormControlLabel
                          key={pract?.id}
                          value={pract?.id}
                          control={<Radio sx={ClientStyles().radioButtonStyle} />}
                          label={`${pract?.firstName} ${pract?.lastName}`}
                        />
                      )
                    );
                  })}
              </RadioGroup>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography sx={ClientStyles().radioGroupTitle}>
                {locales[language].FEMALE.concat(" ", locales[language].PRACTITIONER)}
              </Typography>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="femalePract"
                value={getCurrentSelectedPract()}
                onChange={(e, v) => handlePractSelect(v)}
                sx={ClientStyles().preferenceRadioLabel}
              >
                <FormControlLabel
                  value="ANY_FEMALE"
                  control={<Radio sx={ClientStyles().radioButtonStyle} />}
                  label={locales[language].ANY}
                />
                {currentGroupData &&
                  currentGroupData?.practitioners?.map((pract) => {
                    return (
                      pract?.gender?.toLowerCase() === PRACTITIONER_TYPES.FEMALE?.toLowerCase() && (
                        <FormControlLabel
                          key={pract?.id}
                          value={pract?.id}
                          control={<Radio sx={ClientStyles().radioButtonStyle} />}
                          label={`${pract?.firstName} ${pract?.lastName}`}
                        />
                      )
                    );
                  })}
              </RadioGroup>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", paddingLeft: "10px" }}>
              <Typography sx={ClientStyles().radioGroupTitle}>
                {locales[language].NON_BINARY.concat(" ", locales[language].PRACTITIONER)}
              </Typography>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="nonBinaryPract"
                value={getCurrentSelectedPract()}
                onChange={(e, v) => handlePractSelect(v)}
                sx={ClientStyles().preferenceRadioLabel}
              >
                <FormControlLabel
                  value="ANY_NON_BINARY"
                  control={<Radio sx={ClientStyles().radioButtonStyle} />}
                  label={locales[language].ANY}
                />
                {currentGroupData &&
                  currentGroupData?.practitioners?.map((pract) => {
                    return (
                      pract?.gender?.toLowerCase() === PRACTITIONER_TYPES.NA.toLowerCase() && (
                        <FormControlLabel
                          key={pract?.id}
                          value={pract?.id}
                          control={<Radio sx={ClientStyles().radioButtonStyle} />}
                          label={`${pract?.firstName} ${pract?.lastName}`}
                        />
                      )
                    );
                  })}
              </RadioGroup>
            </Box>
          </Box>
        </Box>
      ) : (
        <Box sx={ClientStyles().noPractitionerText}>{locales[language].NO_PRACTITIONER}</Box>
      )}
    </Box>
  );
};

export default SelectPractitionerPreference;
