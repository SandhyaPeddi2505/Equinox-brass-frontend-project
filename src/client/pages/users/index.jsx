import "./index.scss";

import { ACTION_OPTIONS, REDUX_KEYS, successMessage } from "@config/app-config";
import { Box, Checkbox, Chip, Stack, TextField } from "@mui/material";
import { KeyboardArrowDown, Search, Tune } from "@mui/icons-material";
import React, { lazy, useEffect, useState } from "react";
import { deleteUser, getUsers, updateUser } from "@redux/slices/users";
import { useDispatch, useSelector } from "react-redux";

import { Button } from "@mui/material";
import CommonStyleConstants from "../../components/CommonStyleConstants";
import { DisabledByDefaultRounded } from "@mui/icons-material";
import InputAdornment from "@mui/material/InputAdornment";
import UserStyles from "./dialog/userStyleConstants";
import { emitter } from "@utils/emitter";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { locationsList } from "@redux/slices/locations.slice";
import { getRolesLocation } from "@redux/slices/users.slice";
import { setLocation } from "@redux/slices/users.slice";
import { getRoles } from "@redux/slices/usersRoles.slice";
import { setRoles } from "@redux/slices/usersRoles.slice";

const Table = lazy(() => import("./table"));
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
  const [showInactiveUsers, setShow] = useState(false);
  const [locationsData, setLocationsList] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const location = useSelector((state) => state.usersSlice.locations.userLocation);
  const roles = useSelector((state) => state.usersRolesSlice.data.userLocationRoles);

  const getUsersList = (loading) => {
    dispatch(getUsers())
      .unwrap()
      .then((response) => {
        setUserList(manageUsersData(response.users));
        manageUsersData(response.users);
        if (loading) setIsLoading(false);
      });
  };

  const getLocationsList = () => {
    dispatch(locationsList())
      .unwrap()
      .then((response) => {
        setLocationsList(response);
      });
  };

  const manageUsersData = (users) => {
    const active = [];
    const inActive = [];
    users.length > 0 &&
      users.map((user) => {
        if (user.accessLocked) {
          active.push(user);
        } else inActive.push(user);
      });
    return active.concat(inActive);
  };

  useEffect(() => {
    dispatch(getRolesLocation());
  }, []);

  useEffect(() => {
    dispatch(setLocation(location));
  }, [location]);

  useEffect(() => {
    dispatch(getRoles());
  }, []);

  useEffect(() => {
    dispatch(setRoles(roles));
  }, [roles]);

  useEffect(() => {
    getUsersList();
    getLocationsList();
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
  const handleChange = (event) => {
    setIsLoading(true);
    const targetUser =
      userList.length > 0 &&
      userList.filter((user) => {
        if (String(user.userId) === String(event.target.id)) {
          return user;
        }
      });
    // const payload1 = {
    //   validationOnly: true,
    //   ignoreWarnings: true,
    //   user: {
    //     externalId: targetUser[0]?.externalId || "",
    //     firstName: targetUser[0].firstName || "",
    //     lastName: targetUser[0].lastName || "",
    //     applicationId: 1,
    //     email: targetUser[0]?.email || "",
    //     accessLocked: event?.target?.checked,
    //     userLocationRoles: targetUser[0]?.userLocationRoles || null
    //   },
    //   createdBy: {
    //     userId: "string",
    //     role: "MEMBER"
    //   },
    //   asyncRequest: true
    // };
    const payload = {
      validationOnly: true,
      ignoreWarnings: true,
      user: {
        userId: targetUser[0]?.userId,
        externalId: targetUser[0]?.externalId || "",
        firstName: targetUser[0].firstName || "",
        lastName: targetUser[0].lastName || "",
        applicationId: 1,
        phoneNumber: targetUser[0].phoneNumber || "",
        email: targetUser[0]?.email || "",
        accessLocked: event?.target?.checked,
        userLocationRoles: targetUser[0]?.userLocationRoles || null
      },
      createdBy: {
        userId: "string",
        role: "MEMBER"
      },
      asyncRequest: true
    };
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        getUsersList();
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userUpdated,
            type: "success"
          })
        );
        setIsLoading(false);
      })
      .catch((err) => {
        getUsersList();
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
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
      field: "userLocationRoles",
      headerName: locales[language].LOCATIONS,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left",
      renderCell: (params) => {
        const loc = [
          {
            locationId: 1,
            locationName: "string",
            roles: [
              {
                roleId: 1,
                roleName: "string",
                roleDescription: "string",
                accessDetails: [],
                applicationId: 1
              }
            ]
          },
          {
            locationId: 2,
            locationName: "string",
            roles: [
              {
                roleId: 1,
                roleName: "string",
                roleDescription: "string",
                accessDetails: [],
                applicationId: 1
              }
            ]
          },
          {
            locationId: 3,
            locationName: "string",
            roles: [
              {
                roleId: 1,
                roleName: "string",
                roleDescription: "string",
                accessDetails: [],
                applicationId: 1
              }
            ]
          },
          {
            locationId: 1,
            locationName: "string",
            roles: [
              {
                roleId: 1,
                roleName: "string",
                roleDescription: "string",
                accessDetails: [],
                applicationId: 1
              }
            ]
          }
        ];
        const locations = params?.row?.userLocationRoles || loc;
        return (
          <>
            {locations?.length > 0 ? (
              <Box>
                {locations?.slice(0, 2).map((location, index) => {
                  return (
                    <span>
                      {location.locationName}
                      {locations.length - 1 > index && ", "}
                    </span>
                  );
                })}
                {locations.length > 2 && <span>{`+${locations?.length - 2}`}</span>}
              </Box>
            ) : (
              "--"
            )}
          </>
        );
      }
    },
    {
      field: "accessLocked",
      headerName: locales[language].STATUS,
      width: 100,
      headerAlign: "left",
      align: "left",
      renderCell: (params) => {
        return (
          <Box>
            {params.row.accessLocked && (
              <Checkbox
                defaultChecked={params.row.accessLocked}
                id={params.row.userId}
                onChange={handleChange}
                sx={UserStyles().activeCheckBox}
              />
            )}
            {!params.row.accessLocked && (
              <Checkbox
                icon={<DisabledByDefaultRounded />}
                defaultChecked={params.row.accessLocked}
                id={params.row.userId}
                onChange={handleChange}
                sx={UserStyles().inActiveCheckBox}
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
    setIsLoading(true);
    dispatch(deleteUser(String(userId)))
      .unwrap()
      .then((resp) => {
        getUsersList();
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userDeleted,
            type: "success"
          })
        );
        setIsLoading(false);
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
        setIsLoading(false);
        setDeleteOpen(!isDeleteOpen);
      });
  };

  const viewDetails = (event, rowData) => {
    if (event.field !== "actions" && event.field !== "accessLocked") {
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
    let list = [];
    if (filteredList.length > 0) {
      list = filteredList;
    } else if (searchedValue !== "" && filteredList.length < 1) {
      list = [];
    } else list = userList;
    if (showInactiveUsers) {
      return list;
    } else if (!showInactiveUsers && list.length > 0) {
      return list.filter((item) => {
        if (item.accessLocked) {
          return item;
        }
      });
    }
  };
  const setShowInactive = () => {
    setShow(!showInactiveUsers);
  };
  return (
    <>
      <Box sx={UserStyles().subHeaderBox}>
        <TextField
          flex={5}
          size="small"
          sx={UserStyles().subHeaderTextField}
          label="Search employee ID, Name, email, etc."
          onChange={searchValue}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Search />
              </InputAdornment>
            )
          }}
        />
        <Box flex={1} sx={UserStyles().subHeaderButtonBox}>
          <Button
            sx={!showInactiveUsers ? UserStyles().inActiveUsersButton : UserStyles().activeUsersButton}
            onClick={setShowInactive}
          >
            {locales[language].SHOW_INACTIVE_USERS}
          </Button>
          <Button
            flex={1}
            id="basic-button"
            size="medium"
            aria-haspopup="true"
            sx={CommonStyleConstants().filterButton}
          >
            <Tune sx={UserStyles().tuneIcon} /> {locales[language].FILTER}
            <KeyboardArrowDown sx={UserStyles().KeyboardArrowDown} />
          </Button>
        </Box>
      </Box>

      {!isLoading && (
        <Table labelRowsPerPage={"Per"} rowClickAction={viewDetails} rows={usersList()} columns={columns} />
      )}
      <AddNewUserDialog
        data={rowRecord}
        setRowRecord={setRowRecord}
        open={openCreate}
        onClose={handleCreate}
        getUsersList={getUsersList}
        locationsData={locationsData}
        setIsLoading={setIsLoading}
      />
      <ConfirmDialog
        open={isDeleteOpen}
        btnTxt="yes"
        onClose={closeDialog}
        onSave={() => deleteUserRecord(rowRecord.userId)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Do you want to Delete this user?
        </Box>
      </ConfirmDialog>
      <EditUserDialog
        open={isEdit}
        onClose={closeEdit}
        getUsersList={getUsersList}
        data={rowRecord}
        locationsData={locationsData}
        addNewUser={false}
        userList={userList}
        setIsLoading={setIsLoading}
      />
      <DialogBox
        open={isDetailsDialogOpen}
        userList={userList}
        getUsersList={getUsersList}
        onClose={closeDetails}
        data={rowRecord}
        setIsLoading={setIsLoading}
      />
    </>
  );
};

export default Users;
