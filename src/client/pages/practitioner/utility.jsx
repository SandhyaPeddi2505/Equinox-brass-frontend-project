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
    if (item.technicianName.toLowerCase().includes(searchVal.toLowerCase())) {
      return item;
    } else if (String(item.employeeId).includes(searchVal)) {
      return item;
    }
  });
  setFilteredList(filterBySearch);
};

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
      field: "technicianName",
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
      field: "location",
      headerName: locales[language].LOCATION,
      headerAlign: "left",
      minWidth: 150,
      flex: 1,
      align: "left"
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
