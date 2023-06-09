import React, { useEffect, lazy, useState } from "react";
import { TextField, Box, FormControlLabel, IconButton } from "@mui/material";
import { eventTypesRoutes } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTypeDeteailsApiCall,
  fetchByIdTypeDeteailsApiCall,
  editTypeDeteailsApiCall
} from "@redux/slices/eventTypeSlice";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { showSnackBar } from "@redux/slices/global";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { emitter } from "@utils/emitter";
import { locales } from "@translations";
const Table = lazy(() => import("@components/table"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const AddEventDialog = lazy(() => import("@pages/eventTypes/dialog/addNewEventTypeDialog"));
const EditEventDialog = lazy(() => import("@pages/eventTypes/dialog/editEventTypeDialog"));

const EventTypes = () => {
  const [isOpen, setOpen] = useState(false);
  const [dialogopen, setDialogClose] = useState(false);
  const [editDialogopen, setEditDialogClose] = useState(false);
  const [delID, setDelID] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const eventTypesData = useSelector((state) => state.eventTypeReducer.typeListing.data);
  const eventTypesActiveData = eventTypesData.filter((eventData) => eventData.isActive === 1);

  useEffect(() => {
    dispatch(fetchTypeDeteailsApiCall());
    const onClickMethod = () => {
      setDialogClose(!dialogopen);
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
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "description",
      headerName: "Description",
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "displayName",
      headerName: "Display Name",
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "duration",
      headerName: "Duration",
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "basePrice",
      headerName: "Base Price",
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "Client Range",
      headerName: "Client Range",
      headerAlign: "left",
      width: 104,
      align: "left",
      renderCell: (params) => {
        return (
          <Box style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "left" }}>
            ({params.row.minClient}-{params.row.maxClient})
          </Box>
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
            {params.row.isActive === 1 ? <MatDelete index={params.row}></MatDelete> : ""}
          </div>
        );
      }
    }
  ];

  const deleteRow = (data) => {
    const deleteEventTypeObj = {
      id: data.id,
      basePrice: parseInt(data.basePrice),
      cleanUpTime: parseInt(data.cleanUpTime),
      description: data.description,
      displayName: data.displayName,
      duration: parseInt(data.duration),
      eventServiceType: data.eventServiceType,
      instructions: data.instructions,
      maxClient: parseInt(data.maxClient),
      minClient: parseInt(data.minClient),
      name: data.name,
      prepTime: parseInt(data.prepTime),
      remarks: data.remarks,
      isActive: 0,
      orgClientId: 1,
      createdOn: null,
      modifiedOn: null,
      createdBy: 1,
      modifiedBy: null,
      eventCategory: null,
      eventSubCategory: null,
      evetClassification: null,
      eventCode: null,
      complimentaryEventTypeId: null
    };
    dispatch(editTypeDeteailsApiCall(deleteEventTypeObj))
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

  const handleClose = () => {
    setDialogClose(!dialogopen);
  };
  const edithandleClose = () => {
    setEditDialogClose(!editDialogopen);
  };

  return (
    <>
      <Box display="flex" sx={{ justifyContent: "start" }}>
        <TextField
          size="small"
          sx={{ mb: 2, mt: 4, width: "299px" }}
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
        {eventTypesActiveData ? (
          <Table labelRowsPerPage={"Per"} rows={eventTypesActiveData} columns={columns} rowRoute={eventTypesRoutes} />
        ) : null}
      </Box>
      <ConfirmDialog
        open={isOpen}
        onClose={handleClickOpen}
        btnTxt={locales[language].YES}
        btnCancelTxt={locales[language].NO}
        showCancel={true}
        onSave={() => deleteRow(delID)}
      >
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
