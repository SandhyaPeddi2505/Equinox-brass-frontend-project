import { Box, TextField, Typography, Button } from "@mui/material";
import React, { lazy, useEffect, useState } from "react";
import { columnsData, filterTechnicianList } from "./utility";
import { useDispatch, useSelector } from "react-redux";

import AttachMoneyIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { getAllTechnicians, saveSortOrder } from "@redux/slices/technicianSlice";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { locales } from "@translations";
import { practitioner } from "@config/app-config";
import { useNavigate } from "react-router-dom";
import Backdrop from "@components/loader";
import { emitter } from "@utils/emitter";
import { showSnackBar } from "@redux/slices/global";
import "./index.scss";
import { styleData } from "./practitionerStyles";
import UserStyles from "@pages/users/dialog/userStyleConstants";
const Table = lazy(() => import("@pages/practitioner/table"));

const Practitioners = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [technicianList, setTechnicianList] = useState([]);
  const [duplicateTechnicianList, setDuplicateTechnicianList] = useState([]);
  const [editTechnicianList, setEditTechnicianList] = useState([]);
  const [filteredList, setFilteredList] = useState(technicianList);
  const [searchedValue, setsearchedValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedNumbers, setSelectedNumbers] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"));
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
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
        setTechnicianList(JSON.parse(JSON.stringify(response.data)));
        setDuplicateTechnicianList(JSON.parse(JSON.stringify(response.data)));
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);
  const navigate = useNavigate();
  const handleEditClick = () => {
    // Sort by sortOrder (non-zero first, ascending), then zero sortOrder at the end
    const sorted = [
      ...technicianList.filter((t) => t.sortOrder !== 0).sort((a, b) => a.sortOrder - b.sortOrder),
      ...technicianList.filter((t) => t.sortOrder === 0)
    ];
    setEditTechnicianList(JSON.parse(JSON.stringify(sorted)));
    setIsEditing(true);
  };
  const viewDetails = (id) => {
    const params = { employeeId: id };
    if (id.field != "sortOrder") {
      navigate({
        pathname: `${practitioner.details}/${id.row?.employeeId}`
      });
    }
  };

  const searchValue = (event) => {
    filterTechnicianList(event, setsearchedValue, setFilteredList, isEditing ? editTechnicianList : technicianList);
  };

  const techniciansList = () => {
    const list = isEditing ? editTechnicianList : technicianList;
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    } else {
      if (isEditing) {
        return list;
      }
      return [
        ...list.filter((technician) => technician.sortOrder !== 0).sort((a, b) => a.sortOrder - b.sortOrder),
        ...list.filter((technician) => technician.sortOrder === 0)
      ];
    }
  };
  const handleCancelSort = () => {
    setIsEditing(false);
    setEditTechnicianList([]);
    setSelectedNumbers("");
    setIsDuplicate(false);
    setFilteredList([]);
  };
  const handleSaveSort = () => {
    const isDuplicate = duplicateTechnicianList.some((technician) => {
      return (
        technician.sortOrder !== 0 &&
        duplicateTechnicianList.filter((t) => t.sortOrder === technician.sortOrder).length > 1
      );
    });
    if (isDuplicate) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].PRACTITIONER_SORT_ORDER_ERROR,
          type: "error"
        })
      );
    } else {
      setIsLoading(true);
      const payload = {
        practitionerSortOrders: selectedNumbers,
        locationId: selectedSpaLocation?.locationId,
        modifiedBy: createdBy
      };
      dispatch(saveSortOrder(payload)).then((res) => {
        setIsLoading(false);
        if (res.payload.success) {
          setTechnicianList(JSON.parse(JSON.stringify(editTechnicianList)));
          setDuplicateTechnicianList(JSON.parse(JSON.stringify(editTechnicianList)));
          setEditTechnicianList([]);
          setIsEditing(false);
          setFilteredList([]);
          dispatch(
            showSnackBar({
              open: true,
              message: "Successfully Updated Practitioner Sort Order",
              type: "success"
            })
          );
          dispatch(getAllTechnicians(selectedSpaLocation?.locationId))
            .unwrap()
            .then((response) => {
              setTechnicianList(JSON.parse(JSON.stringify(response.data)));
              setDuplicateTechnicianList(JSON.parse(JSON.stringify(response.data)));
            });
        }
      });
    }
  };
  return !isLoading ? (
    <Box sx={{ display: "flex", flexDirection: "column", height: "auto" }}>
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
        <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
          <Table
            rows={techniciansList()}
            rowClickAction={viewDetails}
            columns={columnsData(
              locales,
              language,
              setSelectedNumbers,
              selectedNumbers,
              handleEditClick,
              isEditing,
              setIsDuplicate,
              isEditing ? setEditTechnicianList : setTechnicianList,
              isEditing ? editTechnicianList : technicianList,
              duplicateTechnicianList,
              setDuplicateTechnicianList
            )}
            isSortingDisabled={isEditing}
          />
        </Box>
      )}
      <Box
        sx={{
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          p: 2,
          borderTop: "1px solid #eee",
          background: "#fff",
          position: "sticky",
          bottom: 0,
          zIndex: 10
        }}
      >
        {isEditing && (
          <>
            <Button
              onClick={handleCancelSort}
              sx={{
                color: (theme) => theme.palette.button.main,
                backgroundColor: (theme) => theme.palette.button.contrastText,
                border: 1,
                padding: "8px 28px",
                borderColor: (theme) => theme.palette.button.main,
                textTransform: "capitalize",
                mr: 1
              }}
              color="info"
              type="button"
            >
              {locales[language].CANCEL}
            </Button>
            <Button
              type="submit"
              onClick={handleSaveSort}
              sx={UserStyles().proceedButton}
              style={{ margin: "2px", minWidth: "100px" }}
            >
              {locales[language].SAVE}
            </Button>
          </>
        )}
      </Box>
    </Box>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default Practitioners;
