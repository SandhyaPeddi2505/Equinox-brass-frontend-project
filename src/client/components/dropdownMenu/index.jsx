import { Button, Menu, MenuItem } from "@mui/material";
import React, { useState } from "react";
import CommonStyleConstants from "../CommonStyleConstants";

const DropdownMenu = (props) => {
  const { anchor, buttonLabel, handleAction, options } = props;
  const [anchorId, setAnchorId] = useState(anchor);
  const open = Boolean(anchorId);
  const handleClick = (event) => {
    setAnchorId(event.currentTarget);
  };
  const handleMenuItem = (option) => {
    setAnchorId(null);
    handleAction(option);
  };

  const handleClose = () => {
    setAnchorId(null);
  };

  const actionDropdown = () => {
    return (
      <div>
        <Button
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          sx={CommonStyleConstants().saveChangesButton}
        >
          {buttonLabel}
        </Button>
        <Menu
          id="basic-menu"
          anchorEl={anchorId}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button"
          }}
        >
          {options?.map((option) => (
            <MenuItem
              key={option.id}
              onClick={() => {
                handleMenuItem(option);
              }}
            >
              {option.label}
            </MenuItem>
          ))}
        </Menu>
      </div>
    );
  };

  return <div>{actionDropdown()}</div>;
};
export default DropdownMenu;
