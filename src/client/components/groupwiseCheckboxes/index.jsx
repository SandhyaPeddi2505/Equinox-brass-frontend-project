import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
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
  InputAdornment
} from "@mui/material";

import { locales } from "@translations";
const GroupwiseCheckbox = () => {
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
    }
  ];

  const [editState, setEditState] = useState(false);
  const [filteredList, setFilteredList] = useState(checkboxData);
  const [searchedValue, setSearchedValue] = useState("");

  const searchValue = (event) => {
    const searchVal = event.target.value;
    console.log("🖖 ~ file: index.jsx:72 ~ searchValue ~ searchVal:", searchVal);

    setSearchedValue(event.target.value);
    if (searchVal === "") {
      setFilteredList(checkboxData);
      return;
    }

    checkboxData.map((data, idx) => {
      if (data.groupName.toLowerCase().includes(searchVal.toLowerCase())) {
        checkboxData[idx] = data;
      } else {
        const sGroup = data.subGroup.filter((nm) => {
          return nm.name.toLowerCase().includes(searchVal) ? nm : 0;
        });

        checkboxData[idx].subGroup = sGroup.length ? sGroup : [];
      }
    });

    setFilteredList(checkboxData);
  };

  const handleChange = () => {
    setEditState(true);
    console.log(1);
  };

  return (
    <>
      <Box display="flex" sx={{ justifyContent: "end" }}>
        <TextField
          size="small"
          placeholder="Search"
          sx={{ mb: 2, mt: 4 }}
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
      </Box>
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
                      {mapData.subGroup?.map((subGroupData) => {
                        return (
                          <FormControlLabel
                            key={subGroupData.id}
                            sx={{ checkBoxLabel }}
                            control={<Checkbox onChange={handleChange} />}
                            label={subGroupData.name}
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
