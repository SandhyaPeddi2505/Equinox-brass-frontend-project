import React, { useEffect, lazy, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Box, TextField } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS, sampleCrudRoutes } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { emitter } from "@utils/emitter";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import { getListData, deleteMemberData } from "@redux/slices/sampleCRUD";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import { showSnackBar } from "@redux/slices/global";
import { getDateTime } from "@utils/date";

const BodyHeader = lazy(() => import("@components/layout/header/bodyHeader"));
const Table = lazy(() => import("@components/table"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));
const MemberAccess = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const listData = useSelector((store) => store[REDUX_KEYS.SAMPLE_CRUD]);
  useEffect(() => {
    return () => {
      dispatch(getListData());
    };
  }, []);

  useEffect(() => {
    const onClickMethod = () => {
      console.log("test");
    };

    const btnAttr = {
      title: "Add New Permission",
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);

  const listDataFormated = listData.data.map((o) => ({ ...o, dob: getDateTime(new Date(o.dob)) }));

  const [isOpen, setOpen] = useState(false);

  const [delID, setDelID] = useState(0);

  const handleClickOpen = (row) => {
    setOpen(!isOpen);
  };
  const handleAction = (rowData, option) => {
    switch (option) {
      case ACTION_OPTIONS.EDIT:
        localStorage.setItem("rowData", JSON.stringify(rowData));
        navigate(sampleCrudRoutes.edit + btoa(rowData));
        break;
      case ACTION_OPTIONS.DELETE:
        setDelID(rowData.id);
        handleClickOpen(rowData);
    }
  };

  const [value, setValue] = useState("");

  const searchValue = (event) => {
    setValue(event.target.value);
    const val = event.target.value;
    if (val.length > 2) {
      dispatch(getListData(event.target.value));
    } else {
      dispatch(getListData());
    }
  };

  const columns = [
    {
      field: "first_name",
      headerName: "First Name",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "last_name",
      headerName: "Last Name",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "dob",
      headerName: "Date of Birth",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "phone",
      headerName: "Phone No",
      headerAlign: "center",
      minWidth: 150,
      flex: 1,
      align: "center"
    },
    {
      field: "address",
      headerName: "Address",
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

  const deleteRow = (id) => {
    dispatch(deleteMemberData(id));
    setOpen(!isOpen);
    dispatch(
      showSnackBar({
        open: true,
        message: "Record deleted Successfully!",
        type: "success"
      })
    );
  };
  // columns for Data Grid
  return (
    <>
      <BodyHeader heading="Sample CRUD List">
        <Button variant="contained" size="large" onClick={() => navigate(sampleCrudRoutes.register)}>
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
        {listDataFormated ? <Table labelRowsPerPage={"Per"} rows={listDataFormated} columns={columns} /> : null}
      </Box>
      <ConfirmDialog open={isOpen} onClose={handleClickOpen} btnTxt="Yes" onSave={() => deleteRow(delID)}>
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          Do you want to Delete this record?
        </Box>
        <Button sx={CommonStyleConstants().saveChangesButton}>Yes</Button>
      </ConfirmDialog>
    </>
  );
};

export default MemberAccess;
