import React, { useState, useEffect, lazy } from "react";
import { Box, TextField } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { useDispatch } from "react-redux";
import { getAllTechnicians } from "@redux/slices/technicianSlice";
import { useNavigate } from "react-router-dom";
import { practitioner } from "@config/app-config";
import { filterTechnicianList, columnsData } from "./utility";
import { useSelector } from "react-redux";
import { locales } from "@translations";
const Table = lazy(() => import("@pages/practitioner/table"));

const index = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [technicianList, setTechnicianList] = useState([]);
  const [filteredList, setFilteredList] = useState(technicianList);
  const [searchedValue, setsearchedValue] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllTechnicians())
      .unwrap()
      .then((response) => {
        setTechnicianList(response);
      });
  }, []);
  const navigate = useNavigate();

  const viewDetails = (id) => {
    const params = { employeeId: id };
    navigate({
      pathname: `${practitioner.details}/${id}`
    });
  };

  const searchValue = (event) => {
    filterTechnicianList(event, setsearchedValue, setFilteredList, technicianList);
  };

  const techniciansList = () => {
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    } else return technicianList;
  };
  return (
    <>
      <Box display="flex" sx={{ justifyContent: "end" }}>
        <TextField
          size="small"
          sx={{ mb: 2, mt: 4, width: "299px" }}
          label={locales[language].SEARCH_EMPLOYEE_AND_ID}
          onChange={searchValue}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <AttachMoneyIcon />
              </InputAdornment>
            )
          }}
        />
      </Box>
      <Table rows={techniciansList()} rowClickAction={viewDetails} columns={columnsData(locales, language)} />
    </>
  );
};

export default index;
