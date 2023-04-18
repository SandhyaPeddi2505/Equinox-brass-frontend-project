import React, { useEffect, lazy, useState } from "react";
import { Button, TextField } from "@mui/material";
import { Box, FormControlLabel, IconButton, Chip, Typography } from "@mui/material";
import { ACTION_OPTIONS, eventTypesRoutes } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTypeDeteailsApiCall,
  deleteTypeDeteailsApiCall,
  fetchByIdTypeDeteailsApiCall
} from "@redux/slices/eventTypeSlice";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { showSnackBar } from "@redux/slices/global";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { emitter } from "@utils/emitter";
const Table = lazy(() => import("@components/table"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const AddEventDialog = lazy(() => import("@pages/eventTypes/addNewEventType"));
const EditEventDialog = lazy(() => import("@pages/eventTypes/editEventType"));

const EventTypes = () => {
  const [isOpen, setOpen] = useState(false);
  const [dialogopen, setDialogClose] = useState(false);
  const [editDialogopen, setEditDialogClose] = useState(false);
  const [delID, setDelID] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  const dispatch = useDispatch();
  const eventTypesData = useSelector((state) => state.eventTypeReducer.typeListing.data);

  // useEffect(() => {
  //   return () => {

  //   };
  // }, []);

  useEffect(() => {
    dispatch(fetchTypeDeteailsApiCall());
    const onClickMethod = () => {
      setDialogClose(!dialogopen);
      console.log("test");
    };

    const btnAttr = {
      title: "Add New Event Type",
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);
  const handleClickOpen = () => {
    setOpen(!isOpen);
  };

  const handleSearchValue = (event) => {
    setSearchValue(event.target.value);
    const val = event.target.value;
    if (val.length > 2) {
      dispatch(fetchTypeDeteailsApiCall(event.target.value));
    } else {
      dispatch(fetchTypeDeteailsApiCall());
    }
  };

  const MatEdit = ({ index }) => {
    const handleEditClick = () => {
      setEditDialogClose(true);
      dispatch(fetchByIdTypeDeteailsApiCall(index));
    };
    return (
      <FormControlLabel
        control={
          <IconButton color="secondary" aria-label="edit" onClick={handleEditClick}>
            <EditOutlinedIcon />
          </IconButton>
        }
      />
    );
  };

  const MatDelete = ({ index }) => {
    const handleDeleteClick = () => {
      setDelID(index);
      setOpen(!isOpen);
    };
    return (
      <FormControlLabel
        control={
          <IconButton color="secondary" aria-label="delete" onClick={handleDeleteClick}>
            <DeleteOutlineOutlinedIcon />
          </IconButton>
        }
      />
    );
  };

  const columns = [
    {
      field: "name",
      headerName: "Name",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "description",
      headerName: "Description",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "displayName",
      headerName: "Dispay Name",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "duration",
      headerName: "Duration",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "basePrice",
      headerName: "Base Price",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "Client Range",
      headerName: "Client Range",
      width: 104,
      renderCell: (params) => {
        return (
          <div className="d-flex justify-content-between align-items-center" style={{ cursor: "pointer" }}>
            ({params.row.minClient}-{params.row.maxClient})
          </div>
        );
      }
    },
    {
      field: "isActive",
      headerName: "Status",
      renderCell: (params) => {
        return params.row.isActive === 1 ? (
          <div>
            <Chip
              label="ACTIVE"
              sx={{
                backgroundColor: "#16D5A5",
                color: (theme) => theme.palette.success.contrastText
              }}
            ></Chip>
          </div>
        ) : (
          <div>
            <Chip
              label="INACTIVE"
              sx={{
                backgroundColor: "#F26469",
                color: (theme) => theme.palette.success.contrastText
              }}
            />
          </div>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 104,
      renderCell: (params) => {
        return (
          <div className="d-flex justify-content-between align-items-center" style={{ cursor: "pointer" }}>
            <MatEdit index={params.row.id} />
            <MatDelete index={params.row.id}></MatDelete>
          </div>
        );
      }
    }
  ];

  const deleteRow = (id) => {
    dispatch(deleteTypeDeteailsApiCall(id))
      .unwrap()
      .then((resp) => {
        dispatch(fetchTypeDeteailsApiCall());
      })
      .catch((err) => {
        dispatch(fetchTypeDeteailsApiCall());
      });
    setOpen(!isOpen);
    dispatch(
      showSnackBar({
        open: true,
        message: "Record deleted Successfully!",
        type: "success"
      })
    );
  };

  const handleCreate = () => {
    setDialogClose(!dialogopen);
  };
  const handleClose = () => {
    setDialogClose(!dialogopen);
  };
  const edithandleClose = () => {
    setEditDialogClose(!editDialogopen);
  };

  return (
    <>
      <Button variant="contained" size="large" onClick={handleCreate}>
        Create
      </Button>
      <Box display="flex" sx={{ justifyContent: "end" }}>
        <TextField
          size="small"
          sx={{ mb: 2, mt: 4 }}
          label="Search"
          onChange={handleSearchValue}
          value={searchValue}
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
        {eventTypesData ? (
          <Table labelRowsPerPage={"Per"} rows={eventTypesData} columns={columns} rowRoute={eventTypesRoutes} />
        ) : null}
      </Box>
      <ConfirmDialog open={isOpen} onClose={handleClickOpen} btnTxt="Yes" onSave={() => deleteRow(delID)}>
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Do you want to Delete this record?
        </Box>
      </ConfirmDialog>

      <EditEventDialog editDialogopen={editDialogopen} edithandleClose={edithandleClose} />
      <AddEventDialog open={dialogopen} handleClose={handleClose} />
    </>
  );
};

export default EventTypes;
