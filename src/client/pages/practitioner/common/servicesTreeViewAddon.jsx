import React from "react";
import { TreeItem, TreeView } from "@mui/lab";
import { ChevronRight, ExpandMore } from "@mui/icons-material";
import { Checkbox } from "@mui/material";
import { useSelector } from "react-redux";
import AppointmentStyles from "@pages/appointment/AppointmentStyleConstants";

import { getAllChild } from "@utils/appointment";
import { SERVICE_TYPES } from "@config/app-config";

function ServicesTreeViewAddon({
  expanded,
  serviceSelection,
  handleServiceGroup,
  treeData,
  setExpanded,
  serviceGroupName,
  searchParam,
  selectedGroupId,
  isDisableFormValues
}) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  // searching if service is available in nested services or not
  const isNodeAvailable = (searchParam, node) => {
    if (node.eventServiceType === SERVICE_TYPES.ADDONS) {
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
    return (
      <TreeItem
        key={nodes.id}
        nodeId={nodes.id}
        onClick={() => handleExpandClick(nodes.id)}
        label={
          <>
            <Checkbox
              disabled={nodes.isServiceGroup ? true : isDisableFormValues}
              sx={nodes.isServiceGroup ? AppointmentStyles().disabledCheckBoxStyle : AppointmentStyles().checkBoxStyle}
              checked={
                nodes.isServiceGroup
                  ? true
                  : serviceSelection?.length
                  ? Boolean(serviceSelection.find((e) => e.id === nodes.id)?.id)
                  : false
              }
              tabIndex={-1}
              disableRipple
              onClick={(event) => {
                handleServiceGroup(event, {
                  ...nodes,
                  serviceGroupName
                });
              }}
            />
            {nodes.name}
          </>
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
        ".MuiTreeItem-root": {
          ".MuiTreeItem-content": {
            padding: "0px",
            ".MuiTreeItem-label": {
              backgroundColor: "transparent !important"
            }
          }
        }
      }}
    >
      {treeData.map((node) => {
        if (isNodeAvailable(searchParam, node)) {
          return renderTree(node);
        }
      })}
    </TreeView>
  );
}

export default ServicesTreeViewAddon;
