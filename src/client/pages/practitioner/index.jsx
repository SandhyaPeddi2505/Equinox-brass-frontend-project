import { Box, TextField, Typography } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { columnsData, filterTechnicianList } from "./utility";
import { useDispatch, useSelector } from "react-redux";

import AttachMoneyIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { getAllTechnicians } from "@redux/slices/technicianSlice";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { locales } from "@translations";
import { practitioner } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import Backdrop from "@components/loader";
import { emitter } from "@utils/emitter";
import "./index.scss";
import { styleData } from "./practitionerStyles";

const Table = lazy(() => import("@pages/practitioner/table"));

const Practitioners = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [technicianList, setTechnicianList] = useState([]);
  const [filteredList, setFilteredList] = useState(technicianList);
  const [searchedValue, setsearchedValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  const dispatch = useDispatch();
  useEffect(() => {
    setIsLoading(true);
    const btnAttr = {
      pageHeader: locales[language].PRACTITIONERS_LIST,
      isVisible: false
    };
    emitter.setHeaderButtonAttr(btnAttr);
    dispatch(getAllTechnicians(selectedSpaLocation?.locationId))
      .unwrap()
      .then((response) => {
        setTechnicianList(response.data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);
  const navigate = useNavigate();

  const viewDetails = (id) => {
    const params = { employeeId: id };
    navigate({
      pathname: `${practitioner.details}/${id.employeeId}`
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
  return !isLoading ? (
    <>
      <Box display="flex" sx={{ justifyContent: "start" }}>
        <TextField
          size="small"
          sx={{ mb: 2, width: "299px" }}
          label="Search Practitioner Name"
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
      {techniciansList().length === 0 ? (
        <Typography sx={styleData.noDataText}>{locales[language].NO_DATA}</Typography>
      ) : (
        <Table rows={techniciansList()} rowClickAction={viewDetails} columns={columnsData(locales, language)} />
      )}
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default Practitioners;
