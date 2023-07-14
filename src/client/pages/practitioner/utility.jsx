// get data for selected location
export const getDataBasedOnLocations = (technicianDetails, selectedLocation) => {
  const locations = technicianDetails?.locations || [];
  let locationObject = {};
  if (locations.length > 0) {
    locations.filter((loc) => {
      if (String(loc.id) === String(selectedLocation)) {
        locationObject = loc;
      }
    });
  }
  return locationObject;
};

// method to filter technicians list based on name and ID
export const filterTechnicianList = (event, setsearchedValue, setFilteredList, technicianList) => {
  const searchVal = event.target.value;
  setsearchedValue(event.target.value);
  if (searchVal === "") {
    setFilteredList(technicianList);
    return;
  }
  const filterBySearch = technicianList.filter((item) => {
    if (item.firstName.toLowerCase().includes(searchVal.toLowerCase())) {
      return item;
    } else if (String(item.employeeId).includes(searchVal)) {
      return item;
    }
  });
  setFilteredList(filterBySearch);
};

import { Box, Checkbox, Chip, Stack, TextField } from "@mui/material";

import React from "react";

export const columnsData = (locales, language) => {
  return [
    {
      field: "employeeId",
      headerName: locales[language].EMPLOYEE_ID,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "firstName",
      valueGetter: (params) => `${params.row.firstName || ""} ${params.row.lastName || ""}`,
      headerName: locales[language].NAME,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "gender",
      headerName: locales[language].GENDER,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
    },
    {
      field: "locations",
      headerName: locales[language].LOCATIONS,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left",
      renderCell: (params) => {
        const locations = params?.row?.locations;
        return (
          <>
            <Box>
              {locations.map((location, index) => {
                return (
                  <span key={location.id}>
                    {location.name}
                    {index < locations.length - 1 && ", "}
                  </span>
                );
              })}
            </Box>
          </>
        );
      }
    }
  ];
};

// Search location method
export const searchLocation = (event, technicianDetails, setsearchedValue, setFilteredList) => {
  const searchVal = event.target.value;
  const locations = technicianDetails?.locations || [];
  setsearchedValue(event.target.value);
  if (searchVal === "") {
    setFilteredList(locations);
    return;
  }
  const filterBySearch = technicianDetails?.locations?.filter((item) => {
    if (item.locationName.toLowerCase().includes(searchVal.toLowerCase())) {
      return item;
    }
  });
  setFilteredList(filterBySearch);
};
