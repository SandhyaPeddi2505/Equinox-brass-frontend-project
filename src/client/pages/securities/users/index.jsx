import React, { useEffect, lazy, useState } from "react";
import { Button, Box, TextField } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { userList, deleteUser } from "@redux/slices/users.slice";
import { showSnackBar } from "@redux/slices/global";

const BodyHeader = lazy(() => import("@components/layout/header/bodyHeader"));
const Table = lazy(() => import("./table"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const CreateUserDialog = lazy(() => import("./dialog/createUserDialog"));
const EditUserDialog = lazy(() => import("./dialog/editUserDialog"));
const DetailUserDialog = lazy(() => import("./dialog/detailUserDialog"));

const Users = () => {
  const dispatch = useDispatch();
  const listData = useSelector((store) => store[REDUX_KEYS.USERS]);
  useEffect(() => {
    return () => {
      dispatch(userList());
    };
  }, []);

  const [isOpen, setOpen] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [isDetailOpen, setDetailOpen] = useState(false);
  const [userRowRecord, setUserRowRecord] = useState({});
  const [value, setValue] = useState("");

  const handleDialogCreateOpen = () => {
    setOpen(!isOpen);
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
    setUserRowRecord(rowData);
    switch (option) {
      case ACTION_OPTIONS.EDIT:
        handleDialogEditOpen();
        break;
      case ACTION_OPTIONS.DELETE:
        handleAlertDeleteOpen();
    }
  };
  const handleCellClick = (rowData) => {
    handleDialogDetailOpen();
    setUserRowRecord(rowData);
  };
  const searchValue = (event) => {
    setValue(event.target.value);
    const val = event.target.value;
    if (val.length > 2) {
      dispatch(userList(event.target.value));
    }
    if (val.length === 2) {
      dispatch(userList());
    }
  };

  const columns = [
    {
      field: "userId",
      headerName: "User ID",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "externalId",
      headerName: "External ID",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "firstName",
      headerName: "First Name",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "lastName",
      headerName: "Last Name",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "email",
      headerName: "Email",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "accessLocked",
      headerName: "Access Locked",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "actions",
      headerAlign: "center",
      align: "center",
      headerName: "Actions",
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
    dispatch(deleteUser(userId))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: "User Deleted Successfully!",
            type: "success"
          })
        );
        dispatch(userList());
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
  // columns for Data Grid
  return (
    <>
      <BodyHeader heading="Users">
        <Button variant="contained" size="large" onClick={() => handleDialogCreateOpen()}>
          Create
        </Button>
      </BodyHeader>
      <Box display="flex" sx={{ justifyContent: "start" }}>
        <TextField
          size="small"
          sx={{ mb: 2, mt: 4, width: "299px" }}
          label="Search"
          onChange={searchValue}
          value={value}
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
        {listData.data ? (
          <Table labelRowsPerPage={"Per"} handleCellClick={handleCellClick} rows={listData.data} columns={columns} />
        ) : null}
      </Box>
      <CreateUserDialog isOpen={isOpen} onClose={handleDialogCreateOpen} />
      <EditUserDialog isOpen={isEditOpen} onClose={handleDialogEditOpen} data={userRowRecord} />
      <DetailUserDialog isOpen={isDetailOpen} onClose={handleDialogDetailOpen} data={userRowRecord} />
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={handleAlertDeleteOpen}
        btnTxt="Yes"
        onSave={() => deleteUserRecord(userRowRecord.userId)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Do you want to Delete this record?
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default Users;
