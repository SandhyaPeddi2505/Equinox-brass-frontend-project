import "../index.scss";

import { Box, Checkbox } from "@mui/material";
import { ChevronRight, ExpandMore } from "@mui/icons-material";
import { TreeItem, TreeView } from "@mui/lab";

import AppointmentStyles from "../AppointmentStyleConstants";
import CustomTooltip from "./tootlTip";
import React from "react";
import { SERVICE_TYPES } from "@config/app-config";
import ServiceToolTipIcon from "@assets/images/svg/serviceToolTipIcon.svg";
import { getAllChild } from "@utils/appointment";
import { isServiceSelected } from "@utils/appointmentTabs";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";
import { isServiceAvailableInServicePackages } from "@utils/filterPractitioners";

function ServicesTreeView({
  expanded,
  serviceSelection,
  handleServiceGroup,
  treeData,
  setExpanded,
  serviceGroupName,
  searchParam,
  selectedGroupId,
  isDisableFormValues,

  locationId
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const servicesByLocation = useSelector((state) => state?.appointment?.data?.data);
  const servicePackagesData = useSelector((state) => state?.servicePackage?.data?.data);

  // searching if service is available in nested services or not
  const isNodeAvailable = (searchParam, node) => {
    if (node.eventServiceType === SERVICE_TYPES.REGULAR) {
      if (searchParam) {
        return node.name.includes(searchParam) || getAllChild([node], searchParam)?.length;
      }
      return !searchParam && node.eventGroupId === selectedGroupId;
    }
    return false;
  };
  const handleExpandClick = (serviceId) => {
    if (expanded.includes(serviceId)) {
      setExpanded((prevExpandedNodes) => prevExpandedNodes.filter((id) => ![serviceId].includes(id)));
    } else {
      setExpanded((prev) => [...prev].concat(serviceId));
    }
  };

  const renderTree = (nodes) => {
    const isDisabled = nodes.isServiceGroup || isDisableFormValues;
    const isSelectedItem =
      nodes.isServiceGroup || (serviceSelection?.length && isServiceSelected(serviceSelection, nodes));
    const servicePackageData =
      isServiceAvailableInServicePackages instanceof Function &&
      isServiceAvailableInServicePackages(nodes.eventCode, true, servicePackagesData, servicesByLocation, locationId);
    return (
      <TreeItem
        key={nodes.id}
        nodeId={nodes.id}
        onClick={() => handleExpandClick(nodes.id)}
        label={
          <Box
            sx={isDisabled ? { pointerEvents: "none" } : ""}
            onClick={(event) => {
              if (!nodes.isServiceGroup) {
                handleServiceGroup(event, {
                  ...nodes,
                  serviceGroupName
                });
              }
            }}
          >
            <Checkbox
              disableElevation
              disabled={nodes.isServiceGroup || isDisableFormValues}
              sx={nodes.isServiceGroup ? AppointmentStyles().disabledCheckBoxStyle : AppointmentStyles().checkBoxStyle}
              checked={isSelectedItem}
              tabIndex={-1}
              disableRipple
              onClick={(event) => {
                handleServiceGroup(event, {
                  ...nodes,
                  serviceGroupName
                });
              }}
            />
            {nodes?.displayName || nodes?.name}{" "}
            {servicePackageData && (
              <CustomTooltip
                title={locales[language].PART_OF_PACKAGE}
                placement="right"
                size="lg"
                variant="outline"
                color=""
              >
                <img src={ServiceToolTipIcon} style={AppointmentStyles().serviceToolTipIcon} />
              </CustomTooltip>
            )}
          </Box>
        }
      >
        {Array.isArray(nodes.services)
          ? nodes.services.map((node) => {
              if (isNodeAvailable(searchParam, node)) {
                return renderTree(node);
              }
            })
          : null}
      </TreeItem>
    );
  };
  return (
    <TreeView
      multiSelect
      defaultCollapseIcon={<ExpandMore />}
      defaultExpandIcon={<ChevronRight />}
      selected={serviceSelection}
      expanded={expanded}
      sx={{
        maxHeight: "270px",
        overflow: "auto",
        WebkitOverflowScrolling: "touch", // Enable smooth scrolling for Safari on iOS
        "&::-webkit-scrollbar": {
          width: "8px", // Set the width of the scrollbar
          height: "8px" // Set the height of the scrollbar
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#ccc", // Style the scrollbar thumb
          borderRadius: "4px" // Add rounded corners to the scrollbar thumb
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "#f0f0f0" // Style the scrollbar track
        }
      }}
    >
      {treeData?.length ? (
        treeData.map((node) => {
          if (isNodeAvailable(searchParam, node)) {
            return renderTree(node);
          }
        })
      ) : (
        <></>
      )}
    </TreeView>
  );
}
ServicesTreeView.propTypes = {
  expanded: PropTypes.array.isRequired,
  serviceSelection: PropTypes.array.isRequired,
  handleServiceGroup: PropTypes.func.isRequired,
  treeData: PropTypes.array.isRequired,
  setExpanded: PropTypes.func.isRequired,
  serviceGroupName: PropTypes.string.isRequired,
  searchParam: PropTypes.string,
  selectedGroupId: PropTypes.array.isRequired,
  isDisableFormValues: PropTypes.bool.isRequired,
  locationId: PropTypes.string.isRequired
};
export default ServicesTreeView;
