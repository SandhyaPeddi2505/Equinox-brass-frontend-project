import React, { useEffect, lazy, useState } from 'react';
import { Box, Chip, TextField } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { getUsers, deleteUser, createUser } from "@redux/slices/users";
import { Button } from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
const Table = lazy(() => import("./table"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const AddNewUserDialog = lazy(() => import("./addNewUser"))
const DialogBox = lazy(() => import("./userDetails/detailsDialog"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const BodyHeader = lazy(() => import("@components/layout/header/bodyHeader"));
const Users = () => {
    const [userList, setUserList] = useState({});
    const [isDeleteOpen, setDeleteOpen] = useState(false);
    const [rowRecord, setRowRecord] = useState({});
    const [isDetailsDialogOpen, setDetailsOpen] = useState(false);
    const [openCreate, setOpenCreate] = useState(false);
    const [filteredList, setFilteredList] = useState(userList);
    const [searchedValue, setsearchedValue] = useState("");
    const dispatch = useDispatch();
    const listData = useSelector((store) => store[REDUX_KEYS]);
    const getUsersList = () => {
        dispatch(getUsers())
            .unwrap()
            .then((response) => {
                setUserList(response);
            }
            );
    }

    useEffect(() => {
        getUsersList();
    }, []);
    const handleAction = (rowData, option, event) => {
        setRowRecord(rowData);
        setDetailsOpen(false);
        if (option === ACTION_OPTIONS.DELETE) {
            // handleAlertDeleteOpen();
            setDeleteOpen(!isDeleteOpen);
        }
    };
    const columns = [
        {
            field: "userId",
            headerName: "User ID",
            headerAlign: "center",
            minWidth: 50,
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
            field: "locations",
            headerName: "Locations",
            headerAlign: "center",
            minWidth: 150,
            flex: 1,
            align: "left",
            renderCell: (params) => {
                return (
                    <Box>
                        {params?.row?.locations?.map((location) => {
                            return <span>{location.name}{", "}</span>
                        })}
                    </Box>
                );
            }
        },
        {
            field: "accessLocked",
            headerName: "Access Locked",
            width: 144,
            renderCell: (params) => {
                return (
                    <Box>
                        {params.row.accessLocked ? <Chip
                            label="ACTIVE"
                            sx={{
                                borderColor: "#16D5A5",
                                border: 1,
                                color: "#16D5A5",
                                backgroundColor: "transparent"
                            }}
                        /> : <Chip
                            label="INACTIVE"
                            sx={{
                                borderColor: "#ff0000",
                                border: 1,
                                color: "#ff0000",
                                backgroundColor: "transparent"
                            }}
                        />}
                    </Box>
                );
            }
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
                            options={[ACTION_OPTIONS.DELETE]}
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
        console.log(userId);

        // setDeleteOpen(!isDeleteOpen);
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
            setRowRecord(event.row)
            setDetailsOpen(!isDetailsDialogOpen);
        }

    }
    const closeDetails = () => {
        setDetailsOpen(!isDetailsDialogOpen);
    }
    const closeDialog = () => {
        setDeleteOpen(!isDeleteOpen)
    }
    const handleCreate = () => {
        setOpenCreate(!openCreate)
    }
    const searchValue = (event)=> {
        console.log(userList);
        const searchVal = event.target.value;
        setsearchedValue(event.target.value);
        if (searchVal === "") { setFilteredList(userList); return; }
        const filterBySearch = userList.filter((item) => {
            if (item.firstName.toLowerCase()
                .includes(searchVal.toLowerCase())) 
                { return item; }
            else if (item.lastName.toLowerCase()
            .includes(searchVal.toLowerCase())) 
            { return item; }
        })
        console.log(filterBySearch);
        setFilteredList(filterBySearch);
    }
    const usersList=()=>{
        if(filteredList.length>0){
            return filteredList;
        } else if(searchedValue!=="" && filteredList.length<1){
            return [];
        }else
        return userList;
    }
    return (
        <>
            <Button
                autoFocus
                sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText
                }}
                onClick={handleCreate}
            >
                Add new user
            </Button>
            <Box display="flex" sx={{ justifyContent: "end" }}>
                <TextField
                    size="small"
                    sx={{ mb: 2, mt: 4 }}
                    label="Search"
                    onChange={searchValue}
                    // value={value}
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
            <AddNewUserDialog open={openCreate} />
            <ConfirmDialog
                open={isDeleteOpen}
                onClose={closeDialog}
                btnTxt="Yes"
                onSave={() => deleteUserRecord(rowRecord.userId)}
            >
                <Box component="div" sx={{ mt: 2, p: 2 }}>
                    Do you want to Delete this record?
                </Box>
            </ConfirmDialog>
            <DialogBox open={isDetailsDialogOpen} onClose={closeDetails} data={rowRecord} />
        </>

    )
}

export default Users;