import React, { useState } from "react";
import { MenuItem, Menu, Stack, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { ACTION_OPTIONS } from "@config/app-config";
import { DeleteOutlined, EditOutlined, Print } from "@mui/icons-material";
import PrintIcon from "@mui/icons-material/Print";
const ITEM_HEIGHT = 48;
const defaultProps = {
  options: [ACTION_OPTIONS.EDIT, ACTION_OPTIONS.DELETE],
  isIconMenu: true
};
const ActionMenu = (props) => {
  const { anchor, options, rowData, handleAction } = props;
  const [anchorId, setAnchorId] = useState(anchor);
  const open = Boolean(anchorId);
  const handleClick = (event) => {
    setAnchorId(event.currentTarget);
  };
  const handleActionClick = (rowData, option) => {
    setAnchorId(null);
    handleAction(rowData, option);
  };

  const handleClose = () => {
    setAnchorId(null);
  };

  const actionDropdown = () => {
    return (
      <>
        <IconButton
          aria-label="more"
          id="long-button"
          aria-controls={open ? "long-menu" : false}
          aria-expanded={open ? "true" : false}
          aria-haspopup="true"
          onClick={handleClick}
        >
          <MoreVertIcon />
        </IconButton>
        <Menu
          id="long-menu"
          MenuListProps={{
            "aria-labelledby": "long-button"
          }}
          anchorId={anchorId}
          open={open}
          onClose={handleClose}
          PaperProps={{
            style: {
              maxHeight: ITEM_HEIGHT * 4.5,
              width: "20ch"
            }
          }}
        >
          {options?.map((option) => (
            <MenuItem
              key={option}
              selected={option === ACTION_OPTIONS.EDIT}
              onClick={() => {
                handleActionClick(rowData, option);
              }}
            >
              {option}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  };

  const actionIons = () => {
    return (
      <>
        <Stack direction="row" spacing={2}>
          {options?.map((option) => (
            <IconButton
              key={option}
              aria-label="delete"
              size="small"
              onClick={() => {
                handleActionClick(rowData, option);
              }}
            >
              {option === ACTION_OPTIONS.EDIT ? <EditOutlined sx={{ size: "large" }} /> : null}
              {option === ACTION_OPTIONS.DELETE ? (
                <DeleteOutlined sx={{ color: (theme) => theme.palette.error.deleteIcon, size: "large" }} />
              ) : null}
              {option === ACTION_OPTIONS.PRINT ? <PrintIcon fontSize="inherit" /> : null}
            </IconButton>
          ))}
        </Stack>
      </>
    );
  };

  return <div>{props.isIconMenu ? actionIons() : actionDropdown()}</div>;
};
ActionMenu.defaultProps = defaultProps;
export default ActionMenu;
