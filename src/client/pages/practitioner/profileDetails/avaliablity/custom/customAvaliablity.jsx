import React, { lazy, useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import { REDUX_KEYS, ACTION_OPTIONS, successMessage } from "@config/app-config";
import { useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { customAvaiablityList, deleteAvaiablity } from "@redux/slices/customAvaiablity.slice";
import { locales } from "@translations";
import { styleData } from "../../../practitionerStyles";

const Table = lazy(() => import("../../../table"));
const ConfirmDialog = lazy(() => import("@components/dialog/confirmDialog"));

const ActionMenu = lazy(() => import("@components/actionMenu"));
const CustomAvaliablity = ({ setCustomUpdateView, locationId, employeeId }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [isLoading, setLoading] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [rowRecord, setRowRecord] = useState({});
  const avaiablityList = useSelector((store) => store[REDUX_KEYS.CUSTOM_AVAIABLITY]);
  const dispatch = useDispatch();
  useEffect(() => {
    return () => {
      dispatch(customAvaiablityList({ locationId, employeeId }));
    };
  }, []);
  const deleteAvaiablityRecord = (id) => {
    setLoading(true);
    dispatch(deleteAvaiablity(id))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.genericDelete,
            type: "success"
          })
        );
        dispatch(customAvaiablityList(1));
        setDeleteOpen(!isDeleteOpen);
        setLoading(false);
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
        setLoading(false);
      });
  };

  const handleAction = (rowData, option, event) => {
    setRowRecord(rowData);
    switch (option) {
      case ACTION_OPTIONS.DELETE:
        handleAlertDeleteOpen();
        break;
      case ACTION_OPTIONS.EDIT:
        setCustomUpdateView({ viewState: true, data: rowData });
        break;
    }
  };

  const handleAlertDeleteOpen = () => {
    setDeleteOpen(!isDeleteOpen);
  };

  const columns = [
    {
      field: "id"
    },
    {
      field: "fromDate"
    },
    {
      field: "toDate"
    },
    {
      field: "isDayOff"
    },
    {
      field: "days",
      headerName: locales[language].DAYS,
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "startTime",
      headerName: locales[language].START_TIME,
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "endTime",
      headerName: locales[language].END_TIME,
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "note",
      headerName: locales[language].NOTES,
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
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
  return (
    <>
      {isLoading ? (
        <CircularProgress color="inherit" size={16} />
      ) : avaiablityList.data ? (
        <Table
          hiddenColumnData={{
            // Hide columns status and traderName, the other columns will remain visible
            id: false,
            fromDate: false,
            toDate: false,
            isDayOff: false
          }}
          labelRowsPerPage={"Per"}
          rows={avaiablityList.data}
          columns={columns}
        />
      ) : null}
      <ConfirmDialog
        open={isDeleteOpen}
        onClose={handleAlertDeleteOpen}
        btnTxt={locales[language].YES}
        onSave={() => deleteAvaiablityRecord(rowRecord.id)}
      >
        <Box component="div" sx={styleData.deleteBox}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
};

export default CustomAvaliablity;
