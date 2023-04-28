import React, { lazy } from "react";
import { Box } from "@mui/material";
import { ACTION_OPTIONS } from "@config/app-config";

const Table = lazy(() => import("../../../table"));

const ActionMenu = lazy(() => import("@components/actionMenu"));

function customList() {
  return [
    {
      id: 1,
      days: "May 1, 2023",
      startTime: "11:00 AM",
      endTime: "05:00 PM",
      notes: "This are the notes"
    },
    {
      id: 2,
      days: "May 2, 2023",
      startTime: "12:00 AM",
      endTime: "08:00 PM",
      notes: "This are the notes"
    }
  ];
}
const CustomAvaliablity = () => {
  const handleAction = (rowData, option, event) => {
    if (option === ACTION_OPTIONS.DELETE) {
      console.log("Delete");
    } else if (option === ACTION_OPTIONS.EDIT) {
      console.log("Edit");
    }
  };
  const columns = [
    {
      field: "days",
      headerName: "Days",
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "startTime",
      headerName: "Start Time",
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "endTime",
      headerName: "End Time",
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "notes",
      headerName: "Notes",
      headerAlign: "left",
      minWidth: 50,
      flex: 1,
      align: "left"
    },
    {
      field: "actions",
      headerAlign: "left",
      align: "left",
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
  return (
    <>
      <Table labelRowsPerPage={"Per"} rows={customList()} columns={columns} />
    </>
  );
};

export default CustomAvaliablity;
