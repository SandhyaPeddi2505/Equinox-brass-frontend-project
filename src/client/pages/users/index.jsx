import React, { useEffect, lazy, useState } from 'react';
import { Box, Chip } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, deleteUser } from "@redux/slices/users";
import { showSnackBar } from "@redux/slices/global";
const Table = lazy(() => import("./table"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const DialogBox = lazy(() => import("@components/dialog"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const BodyHeader = lazy(() => import("@components/layout/header/bodyHeader"));
const Users = () => {
    const [userList, setUserList] = useState({});
    const [isDeleteOpen, setDeleteOpen] = useState(false);
    const [rowRecord, setRowRecord] = useState({});
    const [isDetailsDialogOpen, setDetailsOpen]=useState(false);
    const dispatch = useDispatch();
    const listData = useSelector((store) => store[REDUX_KEYS]);
    const getUsersList=()=>{
        dispatch(getUsers())
        .unwrap()
        .then((response) => {
            setUserList(response);
            console.log(response);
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
        // {
        //     field: "externalId",
        //     headerName: "External ID",
        //     headerAlign: "center",
        //     minWidth: 150,
        //     flex: 1,
        //     align: "center"
        // },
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
                { console.log(params.row.locations, "Row"); }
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
                { console.log(params.row, "Row"); }
                return (
                    <Box>
                        {params.row.accessLocked ? <Chip
                            label="ACTIVE"
                            sx={{
                                borderColor: "#16D5A5",
                                border: 1,
                                //   color: (theme) => theme.palette.success.contrastText
                                color: "#16D5A5",
                                backgroundColor: "transparent"
                            }}
                        /> : <Chip
                            label="INACTIVE"
                            sx={{
                                borderColor: "#ff0000",
                                border: 1,
                                //   color: (theme) => theme.palette.success.contrastText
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

    const viewDetails = (event, option) =>{
        // console.log("inside2", event.SyntheticBaseEvent.target);
        // if(event.target!=="svg.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.css-i4bv87-MuiSvgIcon-root")
        if(event.field!=="actions")
        setDetailsOpen(!isDetailsDialogOpen);
        console.log(event.field);
        
    }
    const closeDialog=()=>{
        setDeleteOpen(!isDeleteOpen)
    }
    return (
        <>
            <Table labelRowsPerPage={"Per"} rowClickAction={viewDetails} rows={userList.users} columns={columns} />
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
            <DialogBox open={isDetailsDialogOpen} onClose={viewDetails} data={rowRecord}>
                <div>User dialog</div>
            </DialogBox>
        </>

    )
}

export default Users;