import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TuneIcon from "@mui/icons-material/Tune";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { REDUX_KEYS } from "@config/app-config";

import CommonStyleConstants from "../CommonStyleConstants";

import { isEmpty } from "lodash";
import { setServicesData, getServicesData } from "@redux/slices/services.slice";

import {
  Button,
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  Typography,
  TextField,
  Toolbar,
  Menu,
  MenuItem,
  InputAdornment
} from "@mui/material";
import { locales } from "@translations";

const GroupwiseCheckbox = (props) => {
  const dispatch = useDispatch();

  // LOCALIZATION
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).setData.data;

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
      setCheckBoxDataList(servicesData);
      setCheckBoxDataListInit(servicesData);
    }
  }, []);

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
          const newData = checkBoxDataListInit.filter((data, idx) => selectedCheckBoxIDs.includes(data.id));
          setCheckBoxDataList(newData);
          return;
        }
      }

      const newFilteredList = [];

      checkBoxDataList.map((obj, idx) => {
        if (obj.groupName.toLowerCase().includes(searchVal)) {
          newFilteredList.push(obj);
        } else {
          const matchedSubGroups = obj.subGroup.filter((ob) => ob.name.toLowerCase().includes(searchVal));
          if (matchedSubGroups.length) {
            newFilteredList.push({ id: obj.id, groupName: obj.groupName, subGroup: matchedSubGroups });
          }
        }
      });

      setCheckBoxDataList(newFilteredList);
    } else {
      if (selectedCheckBoxIDs.length) {
        const newData = [];
        checkBoxDataListInit.map((data, idx) => {
          if (selectedCheckBoxIDs.includes(data.id)) return newData.push(data);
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
    setSelectedCheckBoxIDs((prevIDs) => {
      if (!prevIDs.includes(e)) return [...prevIDs, e];
      else {
        const cID = prevIDs.indexOf(e);
        if (cID > -1) prevIDs.splice(cID, 1);
        return [...prevIDs];
      }
    });
  };

  const [checkedItems, setCheckedItems] = useState([...props.selectedDataIDs]);

  // useEffect(() => {
  //   console.log("checkedItems", checkedItems);
  // }, [checkedItems]);

  const handleFilterItemChecked = (chkID) => {
    // console.log("🖖 ~ file: index.jsx:146 ~ handleFilterItemChecked ~ chkID:", chkID);

    setEditState(true);

    if (!checkedItems.includes(chkID)) {
      setCheckedItems([...checkedItems, chkID]);
    } else {
      const cID = checkedItems.indexOf(chkID);
      if (cID > -1) checkedItems.splice(cID, 1);
      setCheckedItems([...checkedItems]);
    }

    // setCheckedItems((cts) => {
    //   console.log("cts", cts);
    //   if (!cts.includes(chkID)) return [...cts, chkID];
    //   else {
    //     const cID = cts.indexOf(chkID);
    //     if (cID > -1) cts.splice(cID, 1);
    //     console.log("🖖 ~ file: index.jsx:159 ~ setCheckedItems ~ cts:", cID, cts);
    //     return [...cts];
    //   }
    // });
  };

  // useEffect(() => {
  //   handleSave()
  // }, [checkedItems])

  // SAVE CHANGES CLICKED
  const handleSave = () => {
    props.saveCheckBoxData(checkedItems, checkBoxDataListInit);
  };

  return (
    <>
      <Box>
        <Grid container direction="row" justifyContent="space-between" alignItems="center">
          <TextField
            size="small"
            placeholder={locales[language].SEARCH}
            sx={{ justifyContent: "end" }}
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
            sx={{
              backgroundColor: (theme) => theme.palette.background.backgroundFilter,
              color: (theme) => theme.palette.background.filterColor,
              width: "145px",
              height: "38px",
              justifyContent: "space-between",
              alignItems: "center",
              textTransform: "capitalize"
            }}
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
              checkBoxDataListInit.map(({ id, groupName }) => {
                return (
                  <MenuItem
                    sx={{
                      backgroundColor: (theme) => theme.palette.button.backgroundFilterList
                    }}
                    key={id}
                    onClick={() => showHideFilterCheckBoxClick(id)}
                  >
                    <Checkbox
                      sx={{ borderRadius: 0, color: "#E4E4E4", "&.Mui-checked": { color: "#8C71DF" } }}
                      checked={selectedCheckBoxIDs.includes(id)}
                    />
                    {groupName}
                  </MenuItem>
                );
              })}
          </Menu>
        </Grid>

        <Box sx={{ position: "relative" }}>
          <Grid container sx={CommonStyleConstants().gridContainer} spacing={3}>
            {!isEmpty(checkBoxDataList) ? (
              checkBoxDataList?.map(({ id, groupName, subGroup }) => {
                return (
                  !isEmpty(subGroup) && (
                    <Grid item md={6} key={id}>
                      <FormGroup>
                        <Typography sx={CommonStyleConstants().checkBoxGroupName}>{groupName}</Typography>
                        {subGroup?.map(({ id, name, type, addOnIDs, complemIDs }) => {
                          const parentMapped =
                            props.type === "regular" && complemIDs.length && complemIDs.includes(props.currentDataID);

                          return (
                            (props.type === "all" ||
                              (type === props.type && props.currentDataID !== id && !parentMapped)) && (
                              <FormControlLabel
                                key={id}
                                sx={{ checkBoxLabel }}
                                control={
                                  <Checkbox
                                    sx={{
                                      borderRadius: 0,
                                      color: "#E4E4E4",

                                      "&.Mui-checked": { color: "#8C71DF" }
                                    }}
                                    onChange={() => handleFilterItemChecked(id)}
                                    checked={checkedItems.includes(id)}
                                  />
                                }
                                label={name}
                              />
                            )
                          );
                        })}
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

          {props.editable && editState && (
            <Toolbar sx={CommonStyleConstants().saveChangesButton}>
              <Button
                color="info"
                type="button"
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
                }}
                onClick={() => {
                  setEditState(false);
                }}
              >
                {locales[language].CANCEL}
              </Button>
              <Button
                onClick={() => handleSave()}
                sx={{
                  bgcolor: (theme) => theme.palette.button.main,
                  ml: 2,
                  color: (theme) => theme.palette.button.contrastText,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  }
                }}
              >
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
