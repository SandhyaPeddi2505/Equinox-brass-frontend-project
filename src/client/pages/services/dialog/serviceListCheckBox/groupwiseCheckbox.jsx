import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import { TreeView, TreeItem } from "@mui/lab";
import { REDUX_KEYS, SERVICE_TYPES, serviceConstant } from "@config/app-config";
import React, { useEffect, useState, useRef } from "react";
import { getServicesData, setServicesData } from "@redux/slices/services.slice";
import { useDispatch, useSelector } from "react-redux";

import CommonStyleConstants from "@components/CommonStyleConstants";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import filterIcon from "@assets/images/svg/filter-icon.svg";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { isEmpty, filter as _filter } from "lodash";
import { locales } from "@translations";

const GroupwiseCheckbox = ({
  selectedDataIDs,
  saveCheckBoxData,
  type,
  currentDataID,
  editable,
  setSelectedAddOnsList,
  addOnComplCheckedItems,
  alterSelectedTabIds
}) => {
  const dispatch = useDispatch();

  // LOCALIZATION
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const servicesData = useSelector((state) => state[REDUX_KEYS.SERVICES]).setData.data;
  const filterServices = () => {
    const filteredServices = servicesData.map((group) => ({
      ...group,
      services: group.services.filter((service) => !alterSelectedTabIds.includes(service.serviceId))
    }));
    return filteredServices;
  };
  const [checkBoxDataListInit, setCheckBoxDataListInit] = useState(filterServices());
  const [checkBoxDataList, setCheckBoxDataList] = useState(filterServices());
  useEffect(() => {
    if (!servicesData.length) {
      dispatch(getServicesData())
        .unwrap()
        .then((resp) => {
          setCheckBoxDataListInit(resp);
          setServicesData(resp);
          setCheckBoxDataList(resp);
        });
    } else {
      setCheckBoxDataList(filterServices());
      setCheckBoxDataListInit(filterServices());
    }
  }, []);

  const checkBoxLabel = {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    lineHeight: "16px",
    position: "absolute",
    marginLeft: "23px",
    marginTop: "59px",
    textEdge: "cap"
  };

  const [editState, setEditState] = useState(false);
  const [searchedValue, setSearchedValue] = useState("");

  const [selectedCheckBoxIDs, setSelectedCheckBoxIDs] = useState([]);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const treeViewHasData = useRef(false);
  const showServiceGroup = useRef(false); // FOR GROUP NAMES IN FILTER

  // SEARCH AND FILTER DATA BY GROUP AND SUBGROUP
  const searchValue = (event) => {
    if (event) {
      const searchVal = event.target.value.toLowerCase();

      setSearchedValue(event.target.value);
      if (searchVal === "") {
        if (!selectedCheckBoxIDs.length) {
          setCheckBoxDataList(checkBoxDataListInit);
          return;
        } else {
          const newData = checkBoxDataListInit.filter((data, idx) => selectedCheckBoxIDs.includes(data.serviceGroupId));
          setCheckBoxDataList(newData);
          return;
        }
      }

      const newFilteredList = [];

      checkBoxDataList.map((obj, idx) => {
        if (obj.serviceGroupName.toLowerCase().includes(searchVal)) {
          newFilteredList.push(obj);
        } else {
          const matchedSubGroups = obj.services.filter((ob) => ob.serviceName.toLowerCase().includes(searchVal));
          if (matchedSubGroups.length) {
            newFilteredList.push({
              serviceGroupId: obj.serviceGroupId,
              serviceGroupName: obj.serviceGroupName,
              services: matchedSubGroups
            });
          }
        }
      });

      setCheckBoxDataList(newFilteredList);
    } else {
      if (selectedCheckBoxIDs.length) {
        const newData = [];
        checkBoxDataListInit?.map((data, idx) => {
          if (selectedCheckBoxIDs.includes(data.serviceGroupId)) return newData.push(data);
        });

        setCheckBoxDataList(newData.length ? newData : checkBoxDataListInit);
      } else {
        setCheckBoxDataList(checkBoxDataListInit);
      }
    }
  };

  useEffect(() => {
    searchValue();
  }, [selectedCheckBoxIDs]);

  const filterVisibleState = Boolean(anchorEl);

  // ON FILTER BUTTON CLICK
  const showHideFilter = (e) => {
    setAnchorEl(e.currentTarget);
  };

  // FILTER BUTTON CLOSE
  const handleClose = () => setAnchorEl(null);

  const showHideFilterCheckBoxClick = (e) => {
    setSelectedCheckBoxIDs((prevIDs) => {
      if (!prevIDs.includes(e)) return [...prevIDs, e];
      else {
        const cID = prevIDs.indexOf(e);
        if (cID > -1) prevIDs.splice(cID, 1);
        return [...prevIDs];
      }
    });
  };

  const [checkedItems, setCheckedItems] = useState(addOnComplCheckedItems);

  useEffect(() => {
    if (selectedDataIDs) setCheckedItems([...selectedDataIDs]);
  }, [selectedDataIDs]);

  const handleFilterItemChecked = (chkID) => {
    setEditState(true);

    if (!checkedItems.includes(chkID)) {
      setCheckedItems([...checkedItems, chkID]);
      setSelectedAddOnsList([...checkedItems, chkID]);
    } else {
      const cID = checkedItems.indexOf(chkID);
      if (cID > -1) checkedItems.splice(cID, 1);
      setCheckedItems([...checkedItems]);
      setSelectedAddOnsList([...checkedItems]);
    }
  };

  // SAVE CHANGES CLICKED
  const handleSave = () => {
    saveCheckBoxData(checkedItems, checkBoxDataListInit);
  };

  const [showGroupServices, setShowGroupServices] = useState([]);

  useEffect(() => {
    const serviceIDsAry = [];
    const groupIDsAry = [];

    checkBoxDataList?.map((list) => {
      if (list?.services.length) {
        list.services?.map(({ serviceId, eventServiceType, complementoryEventTypeIds, isServiceGroup }) => {
          const parentMapped =
            type === locales[language].REGULAR.toUpperCase() &&
            complementoryEventTypeIds?.length &&
            complementoryEventTypeIds.includes(currentDataID);

          // if (type === serviceConstant.all ||(type === eventServiceType && currentDataID !== serviceId && !parentMapped))
          if (
            type === SERVICE_TYPES.ADDONS ||
            (type === eventServiceType && currentDataID !== serviceId && !parentMapped)
          ) {
            if (!groupIDsAry.includes(`G${list.serviceGroupId}`)) serviceIDsAry.push(`G${list.serviceGroupId}`);

            if (!serviceIDsAry.includes(`S${serviceId}`)) serviceIDsAry.push(`S${serviceId}`);
          }
        });
      }
    });
    setShowGroupServices([...serviceIDsAry, groupIDsAry]);
  }, []);

  useEffect(() => {}, [checkBoxDataList, showGroupServices]);

  const renderGroupwisecheckbox = () => {
    if (!isEmpty(checkBoxDataList)) {
      return checkBoxDataList?.map(({ serviceGroupId, serviceGroupName, services }) => {
        treeViewHasData.current = false;
        const treeView = servicesTreeView(services);

        return (
          !isEmpty(services) &&
          showGroupServices.includes(`G${serviceGroupId}`) && (
            <Grid item md={6} key={serviceGroupId}>
              <FormGroup>
                {treeViewHasData.current && (
                  <Typography sx={CommonStyleConstants().checkBoxGroupName}>{serviceGroupName}</Typography>
                )}
                {treeView}
              </FormGroup>
            </Grid>
          )
        );
      });
    } else {
      return (
        <Grid item md={12} alignItems="center">
          {locales[language].NO_DATA}
        </Grid>
      );
    }
  };

  const servicesTreeView = (services) => {
    return (
      <TreeView
        aria-label="Services"
        defaultCollapseIcon={<ExpandMoreIcon />}
        defaultExpandIcon={<ChevronRightIcon />}
        sx={{ flexGrow: 1, maxWidth: 400, overflowY: "auto" }}
      >
        {services?.map(
          ({
            serviceId,
            serviceName,
            displayName,
            eventServiceType,
            addOnEventTypeIds,
            complementoryEventTypeIds,
            isServiceGroup,
            services,
            masterServicesName
          }) => {
            if (showGroupServices.includes(`S${serviceId}`)) {
              const addOnsSubGrpServs =
                services?.length && _filter(services, { eventServiceType: SERVICE_TYPES.ADDONS });
              const hasSubSubGrp = services?.length && _filter(services, { isServiceGroup: true });

              if (isServiceGroup && !masterServicesName) {
                if (addOnsSubGrpServs.length || hasSubSubGrp.length) {
                  treeViewHasData.current = true;

                  return (
                    <TreeItem
                      className="treeGroup"
                      key={serviceId}
                      nodeId={serviceId}
                      label={displayName}
                      sx={{
                        ".MuiTreeItem-content": {
                          padding: "10px 8px",
                          "&:hover": {
                            backgroundColor: "transparent !important"
                          }
                        },
                        "&.treeGroup > .MuiTreeItem-content": {
                          padding: "10px 8px",
                          "&:hover": {
                            backgroundColor: "transparent !important"
                          }
                        }
                      }}
                    >
                      {addOnsSubGrpServs.map(({ serviceId, serviceName, displayName }) => (
                        <TreeItem
                          key={serviceId}
                          nodeId={serviceId}
                          label={
                            <FormControlLabel
                              sx={{ checkBoxLabel }}
                              control={
                                <Checkbox
                                  sx={CommonStyleConstants().groupwiseCheckboxTreeView}
                                  onChange={() => handleFilterItemChecked(serviceId)}
                                  checked={checkedItems.includes(serviceId)}
                                />
                              }
                              label={`${displayName}`}
                            />
                          }
                        />
                      ))}

                      {hasSubSubGrp.map(({ serviceId, serviceName, displayName, services }) => (
                        <TreeItem
                          className="treeSubGroup"
                          key={serviceId}
                          nodeId={serviceId}
                          label={displayName}
                          sx={{
                            ".MuiTreeItem-content": {
                              padding: "10px 8px",
                              "&:hover": {
                                backgroundColor: "transparent !important"
                              }
                            },
                            "&.treeSubGroup > .MuiTreeItem-content": {
                              padding: "10px 8px",
                              "&:hover": {
                                backgroundColor: "transparent !important"
                              }
                            }
                          }}
                        >
                          {services.map(({ serviceId, serviceName, displayName, eventServiceType }) => {
                            console.log(serviceId, serviceName, displayName, eventServiceType);
                            if (eventServiceType === SERVICE_TYPES.ADDONS) {
                              return (
                                <TreeItem
                                  key={serviceId}
                                  nodeId={serviceId}
                                  label={
                                    <FormControlLabel
                                      sx={{ checkBoxLabel }}
                                      control={
                                        <Checkbox
                                          sx={CommonStyleConstants().groupwiseCheckboxTreeView}
                                          onChange={() => handleFilterItemChecked(serviceId)}
                                          checked={checkedItems.includes(serviceId)}
                                        />
                                      }
                                      label={`${displayName}`}
                                    />
                                  }
                                />
                              );
                            }
                          })}
                        </TreeItem>
                      ))}
                    </TreeItem>
                  );
                }
              } else if (!masterServicesName && eventServiceType === SERVICE_TYPES.ADDONS) {
                return (
                  <TreeItem
                    key={serviceId}
                    nodeId={serviceId}
                    sx={{ "& .MuiTreeItem-iconContainer": { display: "none !important" } }}
                    label={
                      <FormControlLabel
                        sx={{ checkBoxLabel }}
                        control={
                          <Checkbox
                            sx={CommonStyleConstants().groupwiseCheckboxTreeView}
                            onChange={() => handleFilterItemChecked(serviceId)}
                            checked={checkedItems.includes(serviceId)}
                          />
                        }
                        label={`${displayName}`}
                      />
                    }
                  />
                );
              }
            }
          }
        )}
      </TreeView>
    );
  };

  // *** CHECK IF SERVICE GROUP SHOW IN FILTER
  const shouldShowServiceGroup = (services) => {
    showServiceGroup.current = false;
    services?.map(({ serviceId, isServiceGroup, services, masterServicesName }) => {
      if (showGroupServices.includes(`S${serviceId}`)) {
        const addOnsSubGrpServs = services?.length && _filter(services, { eventServiceType: SERVICE_TYPES.ADDONS });
        const hasSubSubGrp = services?.length && _filter(services, { isServiceGroup: true });

        if (isServiceGroup && !masterServicesName) {
          if (addOnsSubGrpServs.length || hasSubSubGrp.length) {
            showServiceGroup.current = true;
            return 1;
          }
        }
      }
    });
  };

  return (
    <>
      <Box sx={{ marginTop: "24px" }}>
        <Grid container direction="row" justifyContent="space-between" alignItems="left">
          <TextField
            size="small"
            placeholder={locales[language].SEARCH_ADDONS}
            sx={{ justifyContent: "end", width: "250px" }}
            label={locales[language].SEARCH_ADDONS}
            onChange={searchValue}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
          />

          <Button
            id="basic-button"
            size="medium"
            aria-controls={filterVisibleState ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={filterVisibleState ? "true" : undefined}
            sx={CommonStyleConstants().filterButton}
            onClick={showHideFilter}
          >
            <img src={filterIcon} style={{ marginLeft: "4px" }} /> {locales[language].FILTER}
            <KeyboardArrowDownIcon sx={{ color: (theme) => theme.palette.background.filterColor }} />
          </Button>

          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={filterVisibleState}
            onClose={handleClose}
            MenuListProps={{
              "aria-labelledby": "basic-button"
            }}
            sx={{
              ".MuiMenu-paper": {
                backgroundColor: "#fff"
              }
            }}
          >
            {!isEmpty(checkBoxDataListInit) &&
              checkBoxDataListInit?.map(({ serviceGroupId, serviceGroupName, services }) => {
                shouldShowServiceGroup(services);

                return (
                  showServiceGroup.current &&
                  showGroupServices.includes(`G${serviceGroupId}`) && (
                    <MenuItem
                      sx={{
                        backgroundColor: (theme) => theme.palette.button.backgroundFilterList
                      }}
                      key={serviceGroupId}
                      onClick={() => showHideFilterCheckBoxClick(serviceGroupId)}
                    >
                      <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>
                        <Checkbox
                          sx={{
                            borderRadius: 0,
                            color: "#E4E4E4",
                            "&.Mui-checked": { color: "#8C71DF" }
                          }}
                          checked={selectedCheckBoxIDs.includes(serviceGroupId)}
                        />
                        {serviceGroupName}
                      </Box>
                    </MenuItem>
                  )
                );
              })}
          </Menu>
        </Grid>

        <Box position="relative">
          <Grid container sx={{ overflow: "scroll", mt: 2, maxHeight: "45vh" }} spacing={3}>
            {renderGroupwisecheckbox()}
          </Grid>

          {editable && editState && (
            <Toolbar sx={CommonStyleConstants().saveChangesButtonDiv}>
              <Button
                sx={{
                  color: (theme) => theme.palette.button.main,
                  bgackgroundColor: (theme) => theme.palette.button.contrastText,
                  border: 1,
                  padding: "7px 28px",
                  borderColor: (theme) => theme.palette.button.main,
                  textTransform: "capitalize",
                  mr: 1
                }}
                color="info"
                type="button"
                onClick={() => {
                  setEditState(false);
                }}
              >
                {locales[language].CANCEL}
              </Button>
              <Button onClick={() => handleSave()} sx={CommonStyleConstants().saveChangesButton}>
                {locales[language].SAVE_CHANGES}
              </Button>
            </Toolbar>
          )}
        </Box>
      </Box>
    </>
  );
};

export default GroupwiseCheckbox;
