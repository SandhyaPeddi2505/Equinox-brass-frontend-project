import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";

import React from "react";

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
    if (`${item.firstName} ${item.lastName}`.toLowerCase().includes(searchVal.toLowerCase())) {
      return item;
    } else if (String(item.employeeId).includes(searchVal)) {
      return item;
    }
  });
  setFilteredList(filterBySearch);
};
const CustomTooltip = styled(({ className, ...props }) => <Tooltip {...props} classes={{ popper: className }} />)(
  ({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: "#232429",
      color: "#DDDEE4",
      fontSize: 11,
      borderRadius: "0px",
      fontWeight: "normal"
    }
  })
);
export const columnsData = (locales, language) => {
  return [
    {
      field: "employeeExternalId",
      headerName: locales[language].EMPLOYEE_ID,
      headerAlign: "left",

      flex: 2,
      align: "left"
    },
    {
      field: "firstName",
      valueGetter: (params) => `${params.row.firstName || ""} ${params.row.lastName || ""}`,
      headerName: locales[language].PRACTITIONER_NAME,
      headerAlign: "left",

      flex: 3,
      align: "left"
    },
    {
      field: "gender",
      headerName: locales[language].GENDER,
      headerAlign: "left",

      flex: 2,
      align: "left"
    },
    {
      field: "locations",
      headerName: locales[language].LOCATION,
      headerAlign: "left",

      flex: 6,
      align: "left",
      renderCell: (params) => {
        const locations = params?.row?.locations;
        return (
          <>
            <CustomTooltip
              title={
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
              }
            >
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
            </CustomTooltip>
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
