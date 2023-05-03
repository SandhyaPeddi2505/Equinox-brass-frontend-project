import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TuneIcon from "@mui/icons-material/Tune";
import SearchIcon from "@mui/icons-material/Search";
import { REDUX_KEYS } from "@config/app-config";

import { get, includes } from "lodash";
import { setMyData, getServicesData } from "@redux/slices/services.slice";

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

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).setData.data;
  // const { addOnsData } = servicesRedux;
  console.log("🖖 ~ file: index.jsx:31 ~ GroupwiseCheckbox ~ addOnsData:", servicesData);

  var checkBoxInitData;

  const [checkBoxDataListOrig, setCheckBoxDataListOrig] = useState(servicesData);
  const [checkBoxDataList, setCheckBoxDataList] = useState(servicesData);

  useEffect(() => {
    console.log("🖖 ~ file: index.jsx:32:", !servicesData.length ? "t" : servicesData);

    if (!servicesData.length) {
      console.log("Data not found, Dispatching again");
      dispatch(getServicesData())
        .unwrap()
        .then((resp) => {
          console.log("🖖 ~ file: index.jsx:31 ~ GroupwiseCheckbox ~ addOnsData: now: ", resp);
          // checkBoxInitData = resp;
          setCheckBoxDataListOrig(resp);
          setMyData(resp);
          setCheckBoxDataList(resp);
        });
    } else {
      console.log("🖖 ~ in else part", servicesData, checkBoxDataList);
      setCheckBoxDataList(servicesData);
      setCheckBoxDataListOrig(servicesData);
      // setNewAd(servicesData);
    }
  }, []);

  // useEffect(() => {
  //   console.log(servicesData);
  // }, [servicesData.setMyData]);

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

  // const checkBoxInitData = props.checkBoxData.slice();
  // const checkBoxInitData = servicesData;
  // const allBackendDataIDs = [props.currentDataID, ...props.selectedDataIDs];
  console.log("🖖 ~ file: index.jsx:40 ~ GroupwiseCheckbox ~ allBackendDataIDs:", checkBoxInitData);

  const [editState, setEditState] = useState(false);
  const [searchedValue, setSearchedValue] = useState("");

  useEffect(() => {
    console.log("Found Original data", checkBoxDataListOrig);
  }, [checkBoxDataListOrig]);

  useEffect(() => {
    console.log("Found data", checkBoxDataList);
  }, [checkBoxDataList]);

  const [selectedCheckBoxIDs, setSelectedCheckBoxIDs] = useState([]);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const searchValue = (event) => {
    if (event) {
      const searchVal = event.target.value.toLowerCase();

      setSearchedValue(event.target.value);
      if (searchVal === "") {
        if (!selectedCheckBoxIDs.length) {
          console.log(
            "🖖 ~ file: index.jsx:102 ~ searchValue Setting data:",
            selectedCheckBoxIDs,
            checkBoxDataList,
            checkBoxDataListOrig
          );
          setCheckBoxDataList(checkBoxDataListOrig);
          return;
        } else {
          const newData = checkBoxDataListOrig.filter((data, idx) => selectedCheckBoxIDs.includes(data.id));
          console.log("🖖 ~ file: index.jsx:102 ~ searchValue Setting data 2:", selectedCheckBoxIDs);
          setCheckBoxDataList(newData);
          return;
        }
      }

      const newFilteredList = [];

      // const loopData = selectedCheckBoxIDs.length ? checkBoxDataList : checkBoxInitData;
      const loopData = checkBoxDataList;
      console.log("🖖 ~ file: index.jsx:116 ~ searchValue ~ loopData:", loopData);
      loopData.map((obj, idx) => {
        if (obj.groupName.toLowerCase().includes(searchVal)) {
          newFilteredList.push(obj);
        } else {
          const matchedSubGroups = obj.subGroup.filter((ob) => ob.name.toLowerCase().includes(searchVal));
          if (matchedSubGroups.length) {
            newFilteredList.push({ id: obj.id, groupName: obj.groupName, subGroup: matchedSubGroups });
          }
        }
      });
      console.log("🖖 ~ file: index.jsx:143 ~ searchValue ~ newFilteredList:", newFilteredList);

      setCheckBoxDataList(newFilteredList);
    } else {
      if (selectedCheckBoxIDs.length) {
        const newData = [];
        checkBoxDataListOrig.map((data, idx) => {
          if (selectedCheckBoxIDs.includes(data.id)) return newData.push(data);
        });

        console.log("🖖Setting Data if", newData);
        setCheckBoxDataList(newData.length ? newData : checkBoxDataListOrig);
      } else {
        console.log("🖖Setting Data else", checkBoxDataListOrig);
        setCheckBoxDataList(checkBoxDataListOrig);
      }
    }
  };

  // useEffect(() => {
  //   console.log("🖖 From UseEffect: checkBoxDataList:", checkBoxDataList);
  // }, [checkBoxDataList]);

  useEffect(() => {
    // console.log("🖖 UseEffect: selectedCheckBoxIDs:", selectedCheckBoxIDs);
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

  useEffect(() => {
    console.log("Got checked items", checkedItems);
  }, [checkedItems]);
  const handleFilterItemChecked = (chkID) => {
    setEditState(true);
    setCheckedItems((cts) => {
      if (!cts.includes(chkID)) return [...cts, chkID];
      else {
        const cID = cts.indexOf(chkID);
        if (cID > -1) cts.splice(cID, 1);
        return [...cts];
      }
    });
    // console.log(props.selectedDataIDs, chkID, checkedItems)
  };
  // *** SAVE CHANGES CLICKED
  const handleSave = () => {
    props.saveCheckBoxData(checkedItems);
    console.log("checkedItems", checkedItems);
  };

  return (
    <>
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
          variant="outlined"
          aria-controls={filterVisibleState ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={filterVisibleState ? "true" : undefined}
          onClick={showHideFilter}
        >
          {locales[language].FILTER} <TuneIcon sx={{ ml: 2 }} />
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
          {checkBoxDataListOrig?.length &&
            checkBoxDataListOrig.map(({ id, groupName }) => {
              return (
                <MenuItem key={id} onClick={() => showHideFilterCheckBoxClick(id)}>
                  <Checkbox checked={selectedCheckBoxIDs.includes(id)} />
                  {groupName}
                </MenuItem>
              );
            })}
        </Menu>
      </Grid>

      <Box sx={{ position: "relative" }}>
        <Grid container sx={{ height: "350px", overflow: "auto", mt: 2 }} spacing={3}>
          {checkBoxDataList?.length > 0 ? (
            checkBoxDataList?.map(({ id, groupName, subGroup }) => {
              return (
                subGroup.length > 0 && (
                  <Grid item md={6} key={id}>
                    <FormGroup>
                      <Typography sx={{ fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" }}>
                        {groupName}
                      </Typography>
                      {subGroup?.map(({ id, name, type, addOnIDs, complemIDs }) => {
                        const parentMapped =
                          props.type === "regular" && complemIDs.length && complemIDs.includes(props.currentDataID);

                        return (
                          type === props.type &&
                          props.currentDataID !== id &&
                          !parentMapped && (
                            <FormControlLabel
                              key={id}
                              sx={{ checkBoxLabel }}
                              control={
                                <Checkbox
                                  onChange={() => handleFilterItemChecked(id)}
                                  checked={checkedItems.includes(id) ? "checked" : ""}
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

        {editState && (
          <Toolbar
            sx={{
              justifyContent: "flex-end",
              position: "absolute",
              bottom: "0",
              backgroundColor: "white",
              width: "100%"
            }}
          >
            <Button
              color="info"
              type="button"
              onClick={() => {
                setEditState(false);
              }}
            >
              {locales[language].CANCEL}
            </Button>
            <Button
              color="info"
              variant="outlined"
              onClick={() => handleSave()}
              sx={{
                ml: 2
              }}
            >
              {locales[language].SAVE_CHANGES}
            </Button>
          </Toolbar>
        )}
      </Box>
    </>
  );
};

export default GroupwiseCheckbox;
