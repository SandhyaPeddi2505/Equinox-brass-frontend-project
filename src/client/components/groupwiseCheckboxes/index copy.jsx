import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import TuneIcon from "@mui/icons-material/Tune";
import SearchIcon from "@mui/icons-material/Search";
import { get, includes } from "lodash";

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
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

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

  const checkboxData = [
    {
      id: 1,
      groupName: "BodyWork",
      subGroup: [
        { id: 1, name: "Chiro", type: "regular" },
        { id: 2, name: "Facial", type: "addOn" },
        { id: 3, name: "Waxing", type: "addOn" },
        { id: 4, name: "Msg", type: "regular" }
      ]
    },
    {
      id: 2,
      groupName: "Skincare",
      subGroup: [
        { id: 1, name: "Hand Care", type: "addOn" },
        { id: 2, name: "Neck care", type: "regular" },
        { id: 3, name: "Legs Care", type: "addOn" }
      ]
    },
    {
      id: 3,
      groupName: "Specialist",
      subGroup: [
        { id: 1, name: "Nail care", type: "addOn" },
        { id: 2, name: "rocktape", type: "regular" },
        { id: 3, name: "cabana", type: "addOn" }
      ]
    },
    {
      id: 4,
      groupName: "Special Moments",
      subGroup: [
        { id: 1, name: "Ultimate", type: "regular" },
        { id: 2, name: "Diamond", type: "addOn" },
        { id: 3, name: "Gold", type: "addOn" }
      ]
    },
    {
      id: 5,
      groupName: "Enhancements",
      subGroup: [
        { id: 1, name: "Oxygen Therepy", type: "addOn" },
        { id: 2, name: "Biomatrix mask", type: "regular" },
        { id: 3, name: "Salt Scrub", type: "addOn" }
      ]
    },
    {
      id: 6,
      groupName: "Classics",
      subGroup: [
        { id: 1, name: "Sweedish Massage", type: "regular" },
        { id: 2, name: "Deep Tissue", type: "addOn" },
        { id: 3, name: "Hot Stone", type: "addOn" }
      ]
    },
    {
      id: 7,
      groupName: "Wellbeing",
      subGroup: [
        { id: 1, name: "Immune Boost", type: "addOn" },
        { id: 2, name: "Sleep", type: "regular" },
        { id: 3, name: "Music healing", type: "addOn" }
      ]
    },
    {
      id: 8,
      groupName: "Special Occasion",
      subGroup: [
        { id: 1, name: "Chiro", type: "regular" },
        { id: 2, name: "Facial", type: "addOn" },
        { id: 3, name: "Waxing", type: "addOn" },
        { id: 4, name: "Msg", type: "regular" }
      ]
    }
  ];

  const checkboxData1 = props.checkboxDatas;
  console.log("🖖 ~ file: index.jsx:116 ~ HERE GroupwiseCheckbox ~ checkboxData:", checkboxData);

  const [editState, setEditState] = useState(false);
  const [filteredList, setFilteredList] = useState(checkboxData);
  const [searchedValue, setSearchedValue] = useState("");
  const [anchorEl, setAnchorEl] = React.useState(null);

  const searchValue = (event) => {
    if (event) {
      const searchVal = event.target.value;

      setSearchedValue(event.target.value);
      if (searchVal === "") {
        if (!filterSelectIds.length) {
          console.log("checkbox Data here.", checkboxData);
          setFilteredList(checkboxData);
          return;
        } else {
          const newData = checkboxData.filter((data, idx) => filterSelectIds.includes(data.id));
          setFilteredList(newData);
          return;
        }
        // }
      }

      filteredList.map((data, idx) => {
        if (data.groupName.toLowerCase().includes(searchVal.toLowerCase())) {
          filteredList[idx] = data;
        } else {
          const sGroup = data.subGroup.filter((nm) => {
            return nm.name.toLowerCase().includes(searchVal) ? nm : 0;
          });

          filteredList[idx].subGroup = sGroup.length ? sGroup : [];
        }
      });

      setFilteredList(filteredList);
    } else {
      if (filterSelectIds.length) {
        const newData = [];
        checkboxData.map((data, idx) => {
          if (filterSelectIds.includes(data.id)) return newData.push(data);
        });

        setFilteredList(newData.length ? newData : checkboxData);
      } else {
        setFilteredList(checkboxData);
      }
    }
  };

  const handleChange = () => {
    console.log("checkedItems", checkedItems);
  };

  const [filterSelectIds, setFilterSelectIds] = useState([]);

  useEffect(() => {
    console.log("🖖 UseEffect: filteredList:", filteredList);
    // searchValue();
  }, [filteredList]);

  useEffect(() => {
    console.log("🖖 UseEffect: filterSelectIds:", filterSelectIds);
    searchValue();
  }, [filterSelectIds]);

  const open = Boolean(anchorEl);
  // ON FILTER BUTTON CLICK
  const handleFilter = (e) => {
    setAnchorEl(e.currentTarget);
  };
  // FILTER BUTTON CLOSE
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleFilterSelect = (e) => {
    setFilterSelectIds((prevIDs) => {
      if (!prevIDs.includes(e)) {
        return [...prevIDs, e];
      } else {
        const cID = prevIDs.indexOf(e);
        if (cID > -1) prevIDs.splice(cID, 1);
        return [...prevIDs];
      }
    });
  };

  const [checkedItems, setCheckedItems] = useState([]);

  const handleChecked = (chkID) => {
    setEditState(true);
    // setCheckedItems((it) => [...it, chkID]);
    setCheckedItems((its) => {
      if (!its.includes(chkID)) {
        return [...its, chkID];
      } else {
        const cID = its.indexOf(chkID);
        if (cID > -1) its.splice(cID, 1);
        return [...its];
      }
    });
  };

  return (
    <>
      <Grid container direction="row" justifyContent="space-between" alignItems="center">
        <TextField
          size="small"
          placeholder="Search"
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
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleFilter}
        >
          Filter {checkboxData?.length} <TuneIcon sx={{ ml: 2 }} />
        </Button>
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button"
          }}
        >
          {checkboxData?.length &&
            checkboxData.map((mapData) => {
              return (
                <MenuItem key={mapData.id} onClick={() => handleFilterSelect(mapData.id)}>
                  <Checkbox checked={filterSelectIds.includes(mapData.id)} />
                  {mapData.groupName}
                </MenuItem>
              );
            })}
        </Menu>
      </Grid>

      <Box>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {filteredList.length &&
            filteredList.map((mapData) => {
              return (
                mapData.subGroup.length > 0 && (
                  <Grid item md={6} key={mapData.id}>
                    <FormGroup>
                      <Typography sx={{ fontWeight: "700", alignItems: "center", size: "13px", lineHeight: "16px" }}>
                        {mapData.groupName}
                      </Typography>
                      {mapData.subGroup?.map(({ id, name }) => {
                        return (
                          <FormControlLabel
                            key={id}
                            sx={{ checkBoxLabel }}
                            control={<Checkbox onChange={() => handleChecked(id)} />}
                            label={name}
                          />
                        );
                      })}
                    </FormGroup>
                  </Grid>
                )
              );
            })}
        </Grid>
        <Grid>
          {editState && (
            <Toolbar sx={{ justifyContent: "flex-end", mt: 5 }}>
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
                onClick={() => handleChange()}
                sx={{
                  ml: 2
                }}
              >
                {locales[language].SAVE_CHANGES}
              </Button>
            </Toolbar>
          )}
        </Grid>
      </Box>
    </>
  );
};

export default GroupwiseCheckbox;
