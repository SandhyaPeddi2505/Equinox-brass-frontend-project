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
        setTechnicianList(response.data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);
  const navigate = useNavigate();
  const handleEditClick = () => {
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
    filterTechnicianList(event, setsearchedValue, setFilteredList, technicianList);
  };

  const techniciansList = () => {
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    } else {
      if (isEditing) {
        return technicianList;
      }
      return [
        ...technicianList.filter((technician) => technician.sortOrder !== 0).sort((a, b) => a.sortOrder - b.sortOrder),
        ...technicianList.filter((technician) => technician.sortOrder === 0)
      ];
    }
  };
  const handleCancelSort = () => {
    setIsEditing(false);
    location.reload();
  };
  const handleSaveSort = () => {
    if (isDuplicate) {
      dispatch(
        showSnackBar({
          open: true,
          message: "Multiple practitioners have the same number",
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
          dispatch(
            showSnackBar({
              open: true,
              message: "Successfully Updated Practitioner Sort Order",
              type: "success"
            })
          );
        }
      });
      setIsEditing(false);
    }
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
        <>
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
              setTechnicianList,
              technicianList
            )}
            isSortingDisabled={isEditing}
          />
          {isEditing && (
            <div style={{ display: "flex", flexDirection: "row-reverse", alignItems: "end", position: "relative" }}>
              <Box>
                <Button
                  type="submit"
                  onClick={() => handleSaveSort()}
                  sx={UserStyles().proceedButton}
                  style={{ margin: "2px", minWidth: "100px" }}
                >
                  {locales[language].SAVE}
                </Button>
              </Box>
              <Box>
                <Button
                  onClick={() => handleCancelSort()}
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
                >
                  {locales[language].CANCEL}
                </Button>
              </Box>
            </div>
          )}
        </>
      )}
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default Practitioners;
