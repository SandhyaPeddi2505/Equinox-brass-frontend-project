import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { getServicesData, setServicesData } from "@redux/slices/services.slice";
import { useDispatch, useSelector } from "react-redux";

import CommonStyleConstants from "@components/CommonStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { REDUX_KEYS } from "@config/app-config";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import { isEmpty } from "lodash";
import { locales } from "@translations";

const GroupwiseCheckbox = ({ selectedDataIDs, saveCheckBoxData, type, currentDataID, editable }) => {
  console.log("🖖 ~ file: groupwiseCheckbox.jsx:28 ~ GroupwiseCheckbox ~ selectedDataIDs:", currentDataID);
  const dispatch = useDispatch();

  // LOCALIZATION
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).setData.data;
  console.log("🖖 ~ file: index.jsx:35 ~ GroupwiseCheckbox ~ servicesData:", servicesData);

  const [checkBoxDataListInit, setCheckBoxDataListInit] = useState(servicesData);
  const [checkBoxDataList, setCheckBoxDataList] = useState(servicesData);

  useEffect(() => {
    if (!servicesData.length) {
      dispatch(getServicesData())
        .unwrap()
        .then((resp) => {
          setCheckBoxDataListInit(resp);
          setServicesData(resp);
          setCheckBoxDataList(resp);
        });
    } else {
      console.log("tertete", servicesData);
      setCheckBoxDataList(servicesData);
      setCheckBoxDataListInit(servicesData);
    }
  }, []);

  useEffect(() => {
    console.log("checkBoxDataListInit", checkBoxDataListInit);
  }, [checkBoxDataListInit]);

  const checkBoxLabel = {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    lineHeight: "16px",
    position: "absolute",
    marginLeft: "23px",
    marginTop: "59px",
    textEdge: "cap"
  };

  const [editState, setEditState] = useState(false);
  const [searchedValue, setSearchedValue] = useState("");

  const [selectedCheckBoxIDs, setSelectedCheckBoxIDs] = useState([]);
  const [anchorEl, setAnchorEl] = React.useState(null);

  // SEARCH AND FILTER DATA BY GROUP AND SUBGROUP
  const searchValue = (event) => {
    if (event) {
      const searchVal = event.target.value.toLowerCase();

      setSearchedValue(event.target.value);
      if (searchVal === "") {
        if (!selectedCheckBoxIDs.length) {
          setCheckBoxDataList(checkBoxDataListInit);
          return;
        } else {
          const newData = checkBoxDataListInit.filter((data, idx) => selectedCheckBoxIDs.includes(data.serviceGroupId));
          setCheckBoxDataList(newData);
          return;
        }
      }

      const newFilteredList = [];

      checkBoxDataList.map((obj, idx) => {
        if (obj.serviceGroupName.toLowerCase().includes(searchVal)) {
          newFilteredList.push(obj);
        } else {
          const matchedSubGroups = obj.services.filter((ob) => ob.serviceName.toLowerCase().includes(searchVal));
          if (matchedSubGroups.length) {
            newFilteredList.push({
              serviceGroupId: obj.serviceGroupId,
              serviceGroupName: obj.serviceGroupName,
              services: matchedSubGroups
            });
          }
        }
      });

      setCheckBoxDataList(newFilteredList);
    } else {
      if (selectedCheckBoxIDs.length) {
        const newData = [];
        checkBoxDataListInit.map((data, idx) => {
          if (selectedCheckBoxIDs.includes(data.serviceGroupId)) return newData.push(data);
        });

        setCheckBoxDataList(newData.length ? newData : checkBoxDataListInit);
      } else {
        setCheckBoxDataList(checkBoxDataListInit);
      }
    }
  };

  useEffect(() => {
    searchValue();
  }, [selectedCheckBoxIDs]);

  const filterVisibleState = Boolean(anchorEl);

  // ON FILTER BUTTON CLICK
  const showHideFilter = (e) => {
    setAnchorEl(e.currentTarget);
  };

  // FILTER BUTTON CLOSE
  const handleClose = () => setAnchorEl(null);

  const showHideFilterCheckBoxClick = (e) => {
    console.log("🖖 ~ file: groupwiseCheckbox.jsx:146 ~ showHideFilterCheckBoxClick ~ e:", e, selectedCheckBoxIDs);
    setSelectedCheckBoxIDs((prevIDs) => {
      if (!prevIDs.includes(e)) return [...prevIDs, e];
      else {
        const cID = prevIDs.indexOf(e);
        if (cID > -1) prevIDs.splice(cID, 1);
        return [...prevIDs];
      }
    });
  };

  useEffect(() => {
    console.log("selectedCheckBoxIDs", selectedCheckBoxIDs);
  }, [selectedCheckBoxIDs]);

  const [checkedItems, setCheckedItems] = useState([]);

  useEffect(() => {
    if (selectedDataIDs) setCheckedItems([...selectedDataIDs]);
  }, [selectedDataIDs]);

  const handleFilterItemChecked = (chkID) => {
    setEditState(true);

    if (!checkedItems.includes(chkID)) {
      setCheckedItems([...checkedItems, chkID]);
    } else {
      const cID = checkedItems.indexOf(chkID);
      if (cID > -1) checkedItems.splice(cID, 1);
      setCheckedItems([...checkedItems]);
    }
  };

  // SAVE CHANGES CLICKED
  const handleSave = () => {
    saveCheckBoxData(checkedItems, checkBoxDataListInit);
  };

  return (
    <>
      <Box>
        <Grid container direction="row" justifyContent="space-between" alignItems="left">
          <TextField
            size="small"
            placeholder={locales[language].SEARCH}
            sx={{ justifyContent: "end", width: "250px" }}
            label={locales[language].SEARCH}
            onChange={searchValue}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
          />

          <Button
            id="basic-button"
            size="medium"
            aria-controls={filterVisibleState ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={filterVisibleState ? "true" : undefined}
            sx={CommonStyleConstants().filterButton}
            onClick={showHideFilter}
          >
            <TuneIcon sx={{ color: (theme) => theme.palette.button.main }} /> {locales[language].FILTER}
            <KeyboardArrowDownIcon sx={{ color: (theme) => theme.palette.background.filterColor }} />
          </Button>

          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={filterVisibleState}
            onClose={handleClose}
            MenuListProps={{
              "aria-labelledby": "basic-button"
            }}
          >
            {!isEmpty(checkBoxDataListInit) &&
              checkBoxDataListInit.map(({ serviceGroupId, serviceGroupName }) => {
                console.log(
                  "🖖 ~ file: groupwiseCheckbox.jsx:240 ~ checkBoxDataListInit.map ~ loop:",
                  serviceGroupId,
                  selectedCheckBoxIDs,
                  selectedCheckBoxIDs.includes(serviceGroupId) ? 1 : 2
                );

                return (
                  <MenuItem
                    sx={{
                      backgroundColor: (theme) => theme.palette.button.backgroundFilterList
                    }}
                    key={serviceGroupId}
                    onClick={() => showHideFilterCheckBoxClick(serviceGroupId)}
                  >
                    <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>
                      <Checkbox
                        sx={{
                          borderRadius: 0,
                          color: "#E4E4E4",
                          "&.Mui-checked": { color: "#8C71DF" }
                        }}
                        checked={selectedCheckBoxIDs.includes(serviceGroupId)}
                      />
                      {serviceGroupName}
                    </Box>
                  </MenuItem>
                );
              })}
          </Menu>
        </Grid>

        <Box position="relative">
          <Grid container sx={CommonStyleConstants().gridContainer} spacing={3}>
            {!isEmpty(checkBoxDataList) ? (
              checkBoxDataList?.map(({ serviceGroupId, serviceGroupName, services }) => {
                return (
                  !isEmpty(services) && (
                    <Grid item md={6} key={serviceGroupId}>
                      <FormGroup>
                        <Typography sx={CommonStyleConstants().checkBoxGroupName}>{serviceGroupName}</Typography>
                        {services?.map(
                          ({
                            serviceId,
                            serviceName,
                            eventServiceType,
                            addOnEventTypeIds,
                            complementoryEventTypeIds
                          }) => {
                            const parentMapped =
                              type === "regular" &&
                              complementoryEventTypeIds?.length &&
                              complementoryEventTypeIds.includes(currentDataID);

                            return (
                              (type === "all" ||
                                (type === eventServiceType && currentDataID !== serviceId && !parentMapped)) && (
                                <FormControlLabel
                                  key={serviceId}
                                  sx={{ checkBoxLabel }}
                                  control={
                                    <Checkbox
                                      sx={CommonStyleConstants().groupwiseCheckbox}
                                      onChange={() => handleFilterItemChecked(serviceId)}
                                      checked={checkedItems.includes(serviceId)}
                                    />
                                  }
                                  label={serviceName}
                                />
                              )
                            );
                          }
                        )}
                      </FormGroup>
                    </Grid>
                  )
                );
              })
            ) : (
              <Grid item md={12} alignItems="center">
                {locales[language].NO_DATA}
              </Grid>
            )}
          </Grid>

          {editable && editState && (
            <Toolbar sx={CommonStyleConstants().saveChangesButtonDiv}>
              <Button
                sx={{
                  color: (theme) => theme.palette.button.main,
                  bgackgroundColor: (theme) => theme.palette.button.contrastText,
                  border: 1,
                  padding: "8px 28px",
                  borderColor: (theme) => theme.palette.button.main,
                  textTransform: "capitalize",
                  mr: 1
                }}
                color="info"
                type="button"
                onClick={() => {
                  setEditState(false);
                }}
              >
                {locales[language].CANCEL}
              </Button>
              <Button onClick={() => handleSave()} sx={CommonStyleConstants().saveChangesButton}>
                {locales[language].SAVE_CHANGES}
              </Button>
            </Toolbar>
          )}
        </Box>
      </Box>
    </>
  );
};

export default GroupwiseCheckbox;
