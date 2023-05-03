import React from "react";
import {
  Avatar,
  Button,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import { Edit } from "@mui/icons-material";

const nameAndImageComponent = (technicianDetails) => {
  return (
    <ListItem>
      <ListItemAvatar>
        {!technicianDetails.profileImage ? (
          <Avatar></Avatar>
        ) : (
          <Avatar>
            <img src={technicianDetails.profileImage} alt="dashboard-icon" height="154" />
          </Avatar>
        )}
      </ListItemAvatar>
      <ListItemText
        primary={`${technicianDetails.technicianName || "--"} ${technicianDetails.technicianLastName || "--"}`}
        secondary={`Employee ID - ${technicianDetails.employeeId}`}
      />
    </ListItem>
  );
};

const profileCommon = (props) => {
  const { technicianDetails } = props;
  return (
    <Box sx={{ display: "flex", gap: "25rem", marginBottom: "25px" }}>
      <List sx={{ width: "100%", minWidth: 360, display: "flex" }}>
      {nameAndImageComponent(technicianDetails)}
        <ListItem>
          <Button
            onClick={props.handleEdit}
            sx={{
              borderColor: (theme) => theme.palette.button.main,
              color: (theme) => theme.palette.button.main
            }}
          >
            <Edit />
          </Button>
        </ListItem>
      </List>
    </Box>
  );
};

export default profileCommon;
