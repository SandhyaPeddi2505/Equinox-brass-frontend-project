import React, { useState, lazy } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { Box, FormControlLabel } from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { practitioner } from "@config/app-config";

const Table = lazy(() => import("@pages/practitioner/table"));

const index = () => {
  const navigate = useNavigate();
  const columnsData = [
    {
      field: "IDNo",
      headerName: "ID No.",
      width: 200
    },
    {
      field: "PractitionerName",
      headerName: "Practitioner Name",
      width: 200
    },
    { field: "Gender", headerName: "Gender", width: 300 },
    { field: "Location", headerName: "Location", width: 300 },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => {
        return (
          <Box>
            {
              <>
                <IconButton >
                  <MatEdit index={params.row} />
                </IconButton>
                <IconButton>
                  <MatDelete index={params.row}></MatDelete>
                </IconButton>
              </>
            }
          </Box>
        );
      }
    }
  ];

  const MatEdit = ({ index }) => {
    const handleEditClick = () => {
      console.log("index", practitioner.details);
      navigate(practitioner.details);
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
  const rowsData = [
    {
      id: 1,
      IDNo: "10015",
      PractitionerName: "Snow",
      Stock: true,
      Gender: "CA Tax",
      Location: "$200"
    },
    {
      id: 2,
      IDNo: "10015",
      PractitionerName: "Lannister",
      Stock: false,
      Gender: "No Tax",
      Location: "$200"
    },
    {
      id: 3,
      IDNo: "10015",
      PractitionerName: "Lannister",
      Stock: true,
      Gender: "No Tax",
      Location: "$200"
    },
    {
      id: 4,
      IDNo: "10015",
      PractitionerName: "Stark",
      Stock: true,
      Gender: "NY Service Tax",
      Location: "$200"
    },
    {
      id: 5,
      IDNo: "10015",
      PractitionerName: "Targaryen",
      Stock: true,
      Gender: "NY Service Tax",
      Location: "$200"
    }
  ];

  return (
    <>
      <Table rows={rowsData} columns={columnsData} />
    </>
  );
};

export default index;
