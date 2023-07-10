import React, { useEffect, lazy, useState } from "react";
import { Box, TextField } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { locationsList, deleteLocation } from "@redux/slices/locations.slice";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import { emitter } from "@utils/emitter";
import { styleData } from "./locationsStyles";
import Backdrop from "@components/loader";

const Table = lazy(() => import("./table/index"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const AddLocation = lazy(() => import("./Dialog/addLocations"));
const EditLocation = lazy(() => import("./Dialog/editLocation"));
const DetailLocation = lazy(() => import("./Dialog/detailLocation"));

const Locations = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const listData = useSelector((store) => store[REDUX_KEYS.LOCATIONS]).data;

  useEffect(() => {
    setIsLoading(true);
    dispatch(locationsList())
      .unwrap()
      .then((response) => {
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    const onClickMethod = handleDialogCreateOpen;
    const btnAttr = {
      title: locales[language].ADD_NEW_LOCATION,
      pageHeader: locales[language].LOCATIONS_LIST,
      onClickMethod,
      isVisible: true
    };
    emitter.setHeaderButtonAttr(btnAttr);
  }, [language]);

  const [isOpenAddLocation, setOpenAddLocation] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [isDetailOpen, setDetailOpen] = useState(false);
  const [locationRowRecord, setLocationRowRecord] = useState({});

  const [filteredList, setFilteredList] = useState(listData);
  const [searchedValue, setsearchedValue] = useState("");
  const [rowRecord, setRowRecord] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleDialogCreateOpen = () => {
    setOpenAddLocation(!isOpenAddLocation);
  };
  const handleAlertDeleteOpen = () => {
    setDeleteOpen(!isDeleteOpen);
  };
  const handleDialogEditOpen = () => {
    setEditOpen(!isEditOpen);
  };
  const handleDialogDetailOpen = () => {
    setDetailOpen(!isDetailOpen);
  };
  const handleAction = (rowData, option) => {
    setLocationRowRecord(rowData);
    switch (option) {
      case ACTION_OPTIONS.EDIT:
        handleDialogEditOpen();
        break;
      case ACTION_OPTIONS.DELETE:
        handleAlertDeleteOpen();
    }
  };
  const viewDetails = (event) => {
    if (event.field !== "actions") {
      setRowRecord(event.row);
      setDetailOpen(true);
    }
  };
  // SEARCH LOCATION
  const searchValue = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);
    if (searchVal === "") {
      setFilteredList(listData);
      return;
    }
    const filterBySearch = listData?.data?.filter((item) => {
      if (item?.name.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item?.zip.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item?.locationCode?.toLowerCase()?.includes(searchVal.toLowerCase())) {
        return item;
      }
    });
    setFilteredList(filterBySearch);
  };

  const locationsTableList = () => {
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    } else return listData.data;
  };

  // DATA COLUMNS
  const columns = [
    {
      field: "name",
      renderHeader: () => <Box sx={styleData.tableHead}>{locales[language].LOCATION}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "phoneNumber",
      renderHeader: () => <Box sx={styleData.tableHead}>{locales[language].PHONE_NUMBER}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "addressLine1",
      renderHeader: () => <Box sx={styleData.tableHead}>{locales[language].ADDRESS_LINE1}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "locationCode",
      renderHeader: () => <Box sx={styleData.tableHead}>{locales[language].LOCATION_CODE}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "zip",
      renderHeader: () => <Box sx={styleData.tableHead}>{locales[language].ZIP}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "actions",
      headerAlign: "center",
      align: "center",
      renderHeader: () => <Box sx={styleData.tableHead}>{locales[language].ACTIONS}</Box>,
      width: 120,
      renderCell: (params) => {
        return (
          <Box>
            <ActionMenu
              options={[ACTION_OPTIONS.EDIT, ACTION_OPTIONS.DELETE]}
              handleAction={handleAction}
              rowData={params.row}
              isIconMenu={true}
            />
          </Box>
        );
      }
    }
  ];

  // TO DELETE ROW DATA
  const deleteLocationRecord = (id) => {
    setIsLoading(true);
    dispatch(deleteLocation(id))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].LOCATION_DELETED,
            type: "success"
          })
        );
        dispatch(locationsList());
        setDeleteOpen(!isDeleteOpen);
        setsearchedValue("");
        setFilteredList([]);
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setDeleteOpen(!isDeleteOpen);
        setsearchedValue("");
        setFilteredList([]);
        setIsLoading(false);
      });
  };

  return !isLoading ? (
    <>
      <Box display="flex" sx={{ justifyContent: "start" }}>
        <TextField
          size="small"
          placeholder="Search"
          sx={{ mb: 2, mt: 4, width: "300px", height: "38px" }}
          label={"Search Location"}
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
      <Box mt={2}>
        {/* {listData.data ? (
          <Table
            labelRowsPerPage={"Per"}
            rows={filteredList?.length ? filteredList : listData?.data}
            rowClickAction={viewDetails}
            columns={columns}
          />
        ) : null} */}
        {listData.data ? (
          <Table labelRowsPerPage={"Per"} rows={locationsTableList()} rowClickAction={viewDetails} columns={columns} />
        ) : null}
      </Box>
      <AddLocation isOpen={isOpenAddLocation} onClose={handleDialogCreateOpen} setIsLoading={setIsLoading} />
      <EditLocation
        isOpen={isEditOpen}
        onClose={handleDialogEditOpen}
        data={locationRowRecord}
        isDataLoading={isLoading}
        setIsLoading={setIsLoading}
      />
      <DetailLocation isOpen={isDetailOpen} onClose={handleDialogDetailOpen} data={rowRecord} />
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={handleAlertDeleteOpen}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => deleteLocationRecord(locationRowRecord.id)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_THIS.concat(" ", locales[language].LOCATION)}?
        </Box>
      </ConfirmDialog>
    </>
  ) : (
    <Backdrop open={isLoading} />
  );
};

export default Locations;
