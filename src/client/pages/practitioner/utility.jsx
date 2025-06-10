import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import UsersEditIcon from "@assets/images/svg/usersEditIcon.svg";
import PropTypes from "prop-types";

import React, { useState } from "react";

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
export const DropdownCell = ({
  params,
  setIsDuplicate,
  setSelectedNumbers,
  isEditing,
  technicianList,
  setTechnicianList
}) => {
  const [selectedValue, setSelectedValue] = useState(params.row.sortOrder || "");
  const handleDropdownChange = (event) => {
    const value = +event.target.value;
    const previousValue = selectedValue; // Store the old value

    const isSortOrderAlreadySelected = technicianList.some((technician) => {
      const isDuplicate = technician.sortOrder === value && technician.employeeId !== params.row.employeeId;
      return isDuplicate;
    });

    setIsDuplicate(isSortOrderAlreadySelected);

    if (isSortOrderAlreadySelected) {
      setSelectedValue(previousValue); // Reset to the old value
    }
    setSelectedValue(value);
    setSelectedNumbers((prev) => {
      const previousArray = Array.isArray(prev) ? prev : [];
      const isDuplicateSortOrder = previousArray.some(
        (item) => item.sortOrder === value && item.practitionerId !== params.row.employeeId
      );

      if (isDuplicateSortOrder) {
        return previousArray;
      }
      const existingIndex = previousArray.findIndex((item) => item.practitionerId === params.row.employeeId);

      if (existingIndex > -1) {
        const updatedNumbers = [...previousArray];
        updatedNumbers[existingIndex] = {
          ...updatedNumbers[existingIndex],
          sortOrder: value
        };
        return updatedNumbers;
      }
      return [...previousArray, { practitionerId: params.row.employeeId, sortOrder: value }];
    });

    const existingIndex = technicianList.findIndex((item) => item.employeeId === params.row.employeeId);
    if (existingIndex > -1) {
      setTechnicianList((prev) => {
        const updatedNumbers = [...prev];
        updatedNumbers[existingIndex] = {
          ...updatedNumbers[existingIndex],
          sortOrder: value
        };
        return updatedNumbers;
      });
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {isEditing ? (
        <select
          onChange={handleDropdownChange}
          value={selectedValue}
          style={{ borderRadius: "5px", border: "1px solid #ccc", width: "70px", height: "25px" }}
        >
          <option value="" disabled></option>
          {technicianList?.map((_, index) => (
            <option key={index} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      ) : (
        <span>{selectedValue || " "}</span>
      )}
    </div>
  );
};
DropdownCell.propTypes = {
  params: PropTypes.shape({
    row: PropTypes.shape({
      sortOrder: PropTypes.number,
      employeeId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
    }).isRequired
  }).isRequired,
  setIsDuplicate: PropTypes.func.isRequired,
  setSelectedNumbers: PropTypes.func.isRequired,
  isEditing: PropTypes.bool.isRequired,
  technicianList: PropTypes.arrayOf(
    PropTypes.shape({
      employeeId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      sortOrder: PropTypes.number
    })
  ).isRequired,
  setTechnicianList: PropTypes.func.isRequired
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
export const columnsData = (
  locales,
  language,
  setSelectedNumbers,
  selectedNumbers,
  handleEditClick,
  isEditing,
  setIsDuplicate,
  setTechnicianList,
  technicianList
) => {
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

      flex: 3,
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
    },
    {
      field: "sortOrder",
      headerName: "Sort Order",
      renderHeader: () => (
        <div style={{ display: "flex", alignItems: "center", fontWeight: "600" }}>
          <span>Sort Order</span>
          <button
            onClick={(event) => {
              event.stopPropagation(); // Prevent triggering column sorting
              handleEditClick(); // Call the edit button handler
            }}
            style={{
              marginLeft: "8px",
              background: "none",
              border: "none",
              borderRadius: "4px",
              padding: "4px 8px",
              cursor: "pointer"
            }}
          >
            <img alt="" src={UsersEditIcon} fontSize="inherit" style={{ marginLeft: "7px", cursor: "pointer" }} />
          </button>
        </div>
      ),
      headerAlign: "left",
      flex: 4,
      align: "left",
      renderCell: (params) => (
        <DropdownCell
          isEditing={isEditing}
          params={params}
          selectedNumbers={selectedNumbers}
          setSelectedNumbers={setSelectedNumbers}
          setTechnicianList={setTechnicianList}
          technicianList={technicianList}
          setIsDuplicate={setIsDuplicate}
        />
      )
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
