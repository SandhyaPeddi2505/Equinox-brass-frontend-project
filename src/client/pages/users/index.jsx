import "./index.scss";

import { ACTION_OPTIONS, successMessage, constants } from "@config/app-config";
import { Box, Button, Checkbox, Chip, Switch, TextField } from "@mui/material";
import { styled } from "@mui/material/styles";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { DisabledByDefaultRounded, KeyboardArrowDown, Search, Tune } from "@mui/icons-material";
import React, { lazy, useEffect, useState } from "react";
import { deleteUser, getUsers, updateUser } from "@redux/slices/users";
import { useDispatch, useSelector } from "react-redux";
import { decryptBase64ToJSONArray } from "@utils/common.js";

import Backdrop from "@components/loader";
import CommonStyleConstants from "../../components/CommonStyleConstants";
import InputAdornment from "@mui/material/InputAdornment";
import UserStyles from "./dialog/userStyleConstants";
import { emitter } from "@utils/emitter";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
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
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const selectedSpaLocation = decryptBase64ToJSONArray(
    localStorage.getItem(constants?.selectedSpaLocation)
  )?.locationId;
  const getUsersList = (loading, loadData) => {
    if (loading) setIsLoading(true);
    dispatch(getUsers(selectedSpaLocation))
      .unwrap()
      .then((response) => {
        setUserList(manageUsersData(response.users));
        manageUsersData(response.users);
        if (loading) setIsLoading(false);
      })
      .catch(() => {
        if (loading) setIsLoading(false);
      });
  };

  const manageUsersData = (users) => {
    const active = [];
    const inActive = [];
    users.length > 0 &&
      users.map((user) => {
        if (!user.accessLocked) {
          active.push(user);
        } else inActive.push(user);
      });
    return active.concat(inActive);
  };

  useEffect(() => {
    getUsersList(true, true);
    const onClickMethod = () => {
      setOpenCreate(!openCreate);
    };
    const btnAttr = {
      title: locales[language].ADD_NEW_USER,
      pageHeader: locales[language].USERS,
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
      viewDetails(rowData);
    }
  };
  const navigations = useSelector((state) => state.navigationMenus);

  const createdBy = navigations?.data?.userId;
  const handleChange = (event) => {
    setIsLoading(true);
    const targetUser =
      userList.length > 0 &&
      userList.filter((user) => {
        if (String(user.userId) === String(event.target.id)) {
          return user;
        }
      });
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
        accessLocked: !event?.target?.checked,
        userLocationRoles: targetUser[0]?.userLocationRoles || null
      },
      modifiedBy: {
        userId: createdBy,
        role: "MEMBER"
      },
      asyncRequest: true
    };
    dispatch(updateUser(payload))
      .unwrap()
      .then((response) => {
        getUsersList();
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userUpdated,
            type: "success"
          })
        );
      })
      .catch((err) => {
        getUsersList();
        setIsLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  const CustomTooltip = styled(({ className, ...props }) => <Tooltip {...props} classes={{ popper: className }} />)(
    ({ theme }) => ({
      [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: "#232429",
        color: "#DDDEE4",
        fontSize: 11,
        borderRadius: "0px"
      }
    })
  );
  const columns = [
    {
      field: "userId",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].USER_ID}</Box>,
      headerAlign: "left",
      minWidth: 70,
      flex: 0.5,
      align: "left"
    },
    {
      field: "firstName",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].FIRST_NAME}</Box>,
      headerAlign: "left",
      flex: 0.4,
      minWidth: 120,
      align: "left"
    },
    {
      field: "lastName",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].LAST_NAME}</Box>,
      headerAlign: "left",
      flex: 0.5,
      minWidth: 130,
      align: "left"
    },
    {
      field: "email",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].EMAIL}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1.1,
      align: "left"
    },
    {
      field: "userLocationRoles",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].LOCATIONS}</Box>,
      headerAlign: "left",
      minWidth: 150,
      flex: 1.2,
      align: "left",
      renderCell: (params) => {
        const locations = params?.row?.userLocationRoles || [];
        return (
          <>
            {locations?.length > 0 ? (
              <CustomTooltip
                title={
                  <Box>
                    {locations?.slice(0, 2).map((location, index) => {
                      return (
                        <span key={index}>
                          {location?.locationName}
                          {locations?.length - 1 > index && ", "}
                        </span>
                      );
                    })}
                    {locations?.length > 2 && <span>{`+${locations?.length - 2}`}</span>}
                  </Box>
                }
              >
                <Box>
                  {locations?.slice(0, 2).map((location, index) => {
                    return (
                      <span key={index}>
                        {location?.locationName}
                        {locations?.length - 1 > index && ", "}
                      </span>
                    );
                  })}
                  {locations?.length > 2 && <span>{`+${locations?.length - 2}`}</span>}
                </Box>
              </CustomTooltip>
            ) : (
              "--"
            )}
          </>
        );
      }
    },
    {
      field: "accessLocked",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].STATUS}</Box>,

      width: 100,
      headerAlign: "left",
      minWidth: 70,
      flex: 0.5,
      align: "left",
      renderCell: (params) => {
        return (
          <Box>
            {!params.row.accessLocked && <Chip label={"ACTIVE"} sx={UserStyles().activeChip}></Chip>}
            {params.row.accessLocked && <Chip label={"INACTIVE"} sx={UserStyles().inactiveChip}></Chip>}
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerAlign: "left",
      minWidth: 70,
      flex: 0.5,
      align: "left",
      renderHeader: () => <Box sx={UserStyles().tableHead}>{locales[language].ACTIONS}</Box>,

      renderCell: (params) => {
        return (
          <Box>
            {!params.row.accessLocked && (
              <ActionMenu
                options={[ACTION_OPTIONS.EDIT, ACTION_OPTIONS.DELETE]}
                handleAction={handleAction}
                rowData={params.row}
                isIconMenu={true}
              />
            )}
            {params.row.accessLocked && (
              <ActionMenu
                options={[ACTION_OPTIONS.EDIT]}
                handleAction={handleAction}
                rowData={params.row}
                isIconMenu={true}
              />
            )}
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
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.userDeleted,
            type: "success"
          })
        );
        setDeleteOpen(!isDeleteOpen);
        setIsLoading(false);
        setsearchedValue("");
        setFilteredList([]);
        getUsersList();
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
        setIsLoading(false);
      });
  };

  const viewDetails = (rowData) => {
    setRowRecord(rowData);
    setDetailsOpen(!isDetailsDialogOpen);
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
    setsearchedValue(event.target.value);
    if (searchedValue === "") {
      setFilteredList(userList);
      return;
    }
    const filterBySearch = userList.filter((item) => {
      if (item.firstName.toLowerCase().includes(searchedValue.toLowerCase())) {
        return item;
      } else if (item.lastName.toLowerCase().includes(searchedValue.toLowerCase())) {
        return item;
      } else if (item.email.toLowerCase().includes(searchedValue.toLowerCase())) {
        return item;
      } else if (item.userLocationRoles && item.userLocationRoles.length > 0) {
        let matchningItem = null;
        item.userLocationRoles.filter((loc) => {
          if (loc.locationName.toLowerCase().includes(searchedValue.toLowerCase())) {
            matchningItem = item;
          }
        });
        if (matchningItem) return matchningItem;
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
        if (!item.accessLocked) {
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
          label={locales[language].SEARCH_USERS}
          value={searchedValue}
          defaultValue={""}
          onChange={searchValue}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Search style={{ fontSize: 18 }} />
              </InputAdornment>
            ),
            style: { height: "38px" }
          }}
        />
        <Button
          sx={!showInactiveUsers ? UserStyles().inActiveUsersButton : UserStyles().activeUsersButton}
          onClick={setShowInactive}
        >
          {locales[language].SHOW_INACTIVE_USERS}
        </Button>
      </Box>

      {!isLoading ? (
        <Table labelRowsPerPage={"Per"} rows={usersList()} columns={columns} />
      ) : (
        <Backdrop open={isLoading} />
      )}
      <AddNewUserDialog
        data={rowRecord}
        setRowRecord={setRowRecord}
        open={openCreate}
        onClose={handleCreate}
        getUsersList={getUsersList}
        setIsLoading={setIsLoading}
      />
      <ConfirmDialog
        open={isDeleteOpen}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        onClose={closeDialog}
        showCancel={true}
        onSave={() => deleteUserRecord(rowRecord.userId)}
        isLoading={isLoading}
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
