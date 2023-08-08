import { Button, Menu, MenuItem } from "@mui/material";
import React, { useState } from "react";
import AppointmentStyles from "../AppointmentStyleConstants";
import { takeRight as _takeRight } from "lodash";
import { renderCardIcon } from "@utils/client";

const HoverMenu = (props) => {
  const { anchor, buttonLabel, cardImages, handleAction, options } = props;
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
          onMouseOver={handleClick}
        >
          {buttonLabel}
        </Button>
        <Menu
          id="basic-menu"
          anchorEl={anchorId}
          open={open}
          keepMounted
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button"
          }}
        >
          {options?.length
            ? options.map((option, index) => {
                if (index === 0) {
                  return;
                }
                return (
                  <MenuItem
                    key={option}
                    sx={AppointmentStyles().cardOptionDropdownStyle}
                    onClick={() => {
                      handleMenuItem(option);
                    }}
                  >
                    {renderCardIcon(option.cardType) && (
                      <img src={renderCardIcon(option.cardType)} style={AppointmentStyles().visaIconStyle} />
                    )}{" "}
                    XXXX XXXX XXXX {_takeRight(option.cardNumber?.replace(/\s/g, ""), 4)?.join("")}
                  </MenuItem>
                );
              })
            : null}
        </Menu>
      </div>
    );
  };

  return <div>{actionDropdown()}</div>;
};
export default HoverMenu;
