import React, { useEffect, lazy, useState } from "react";
import { Box, Chip, TextField, Button } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS, successMessage } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { getUsers, deleteUser, createUser } from "@redux/slices/users";

import { showSnackBar } from "@redux/slices/global";
import { emitter } from "@utils/emitter";
import { useSelector } from "react-redux";
import { locales } from "@translations";
const Table = lazy(() => import("./table"));
import "./index.scss";
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const AddNewUserDialog = lazy(() => import("./dialog/addNewUser"));
const EditUserDialog = lazy(() => import("./dialog/editUserDetails"));
const DialogBox = lazy(() => import("./dialog/userDetails"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const Users = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [userList, setUserList] = useState([]);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [rowRecord, setRowRecord] = useState({});
  const [isDetailsDialogOpen, setDetailsOpen] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);
  const [filteredList, setFilteredList] = useState(userList);
  const [searchedValue, setsearchedValue] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const dispatch = useDispatch();
  const getUsersList = () => {
    dispatch(getUsers())
      .unwrap()
      .then((response) => {
        setUserList(response);
      });
  };

  useEffect(() => {
    getUsersList();
    const onClickMethod = () => {
      setOpenCreate(!openCreate);
    };
    const btnAttr = {
      title: "Add New User",
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);
  const handleAction = (rowData, option, event) => {
    setRowRecord(rowData);
    setDetailsOpen(false);
    if (option === ACTION_OPTIONS.DELETE) {
      setDeleteOpen(!isDeleteOpen);
    } else if (option === ACTION_OPTIONS.EDIT) {
      setIsEdit(!isEdit);
    }
  };
  const columns = [
    {
      field: "userId",
      headerName: locales[language].USER_ID,
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "firstName",
      headerName: locales[language].FIRST_NAME,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "lastName",
      headerName: locales[language].LAST_NAME,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "email",
      headerName: locales[language].EMAIL,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "locations",
      headerName: locales[language].LOCATIONS,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left",
      renderCell: (params) => {
        const locations = params?.row?.locations;
        return (
          <>
            {locations?.length > 0 && (
              <Box>
                {locations?.slice(0, 2).map((location, index) => {
                  return (
                    <span>
                      {location.name}
                      {index !== 1 && ", "}
                    </span>
                  );
                })}
                <span>{`+${locations?.length - 2}`}</span>
              </Box>
            )}
          </>
        );
      }
    },
    {
      field: "accessLocked",
      headerName: locales[language].STATUS,
      width: 144,
      headerAlign: "left",
      align: "left",
      renderCell: (params) => {
        return (
          <Box>
            {!params.row.accessLocked ? (
              <Chip
                label="INACTIVE"
                sx={{
                  borderColor: (theme) => theme.palette.error.main,
                  border: 1,
                  color: (theme) => theme.palette.error.main,
                  backgroundColor: (theme) => theme.palette.error.contrastText
                }}
              />
            ) : (
              <Chip
                label="ACTIVE"
                sx={{
                  borderColor: (theme) => theme.palette.success.main,
                  border: 1,
                  color: (theme) => theme.palette.success.main,
                  backgroundColor: (theme) => theme.palette.error.contrastText
                }}
              />
            )}
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerAlign: "left",
      align: "left",
      headerName: locales[language].ACTIONS,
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
  const deleteUserRecord = (userId) => {
    dispatch(deleteUser(String(userId)))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userDeleted,
            type: "success"
          })
        );
        getUsersList();
        setDeleteOpen(!isDeleteOpen);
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
      });
  };

  const viewDetails = (event, rowData) => {
    if (event.field !== "actions") {
      setRowRecord(event.row);
      setDetailsOpen(!isDetailsDialogOpen);
    }
  };
  const closeDetails = () => {
    setDetailsOpen(!isDetailsDialogOpen);
  };
  const closeDialog = () => {
    setDeleteOpen(!isDeleteOpen);
  };
  const handleCreate = () => {
    setOpenCreate(!openCreate);
  };
  const closeEdit = () => {
    setIsEdit(!isEdit);
  };
  const searchValue = (event) => {
    const searchVal = event.target.value;
    setsearchedValue(event.target.value);
    if (searchVal === "") {
      setFilteredList(userList);
      return;
    }
    const filterBySearch = userList.filter((item) => {
      if (item.firstName.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item.lastName.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      } else if (item.email.toLowerCase().includes(searchVal.toLowerCase())) {
        return item;
      }
    });
    setFilteredList(filterBySearch);
  };
  const usersList = () => {
    if (filteredList.length > 0) {
      return filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      return [];
    } else return userList;
  };
  return (
    <>
      <Box display="flex" sx={{ justifyContent: "start" }}>
        <TextField
          size="small"
          sx={{ mb: 2, mt: 4, width: "299px" }}
          label="Search"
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
      <Table labelRowsPerPage={"Per"} rowClickAction={viewDetails} rows={usersList()} columns={columns} />
      <AddNewUserDialog
        data={rowRecord}
        setRowRecord={setRowRecord}
        open={openCreate}
        close={handleCreate}
        getUsersList={getUsersList}
      />
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={closeDialog}
        btnTxt="Yes"
        onSave={() => deleteUserRecord(rowRecord.userId)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Do you want to Delete this user?
        </Box>
      </ConfirmDialog>
      <EditUserDialog open={isEdit} onClose={closeEdit} getUsersList={getUsersList} data={rowRecord} />
      <DialogBox open={isDetailsDialogOpen} userList={userList} onClose={closeDetails} data={rowRecord} />
    </>
  );
};

export default Users;
