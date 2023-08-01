import { Avatar, Box, Button, List, ListItem, ListItemAvatar, ListItemText, Typography } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";

import EditAction from "@assets/images/svg/editAction.svg";
import React from "react";
import { locales } from "@translations";
import { styleData } from "../practitionerStyles";
import { useSelector } from "react-redux";

const nameAndImageComponent = (technicianDetails, setProfileImage, profileImage, isEditOpen, language) => {
  const deleteImage = () => {
    setProfileImage(null);
  };
  return (
    <ListItem sx={{ paddingLeft: "0px", paddingTop: "0px" }}>
      <ListItemAvatar>
        {!technicianDetails?.profileImage ? (
          <Avatar sx={styleData.avatarStyle}></Avatar>
        ) : (
          <Avatar sx={styleData.avatarStyle}>
            <img src={technicianDetails?.profileImage} alt="dashboard-icon" height="154" />
          </Avatar>
        )}
      </ListItemAvatar>
      <Box sx={{ marginLeft: "5px", paddingTop: "12px" }}>
        <Typography sx={{ fontWeight: "700", marginBottom: "7px", cursor: "default" }}>{`${
          technicianDetails?.firstName || "--"
        } ${technicianDetails?.lastName || "--"}`}</Typography>

        <Box sx={{ display: "flex" }}>
          <Typography sx={styleData.profileDataLabel}>{`${locales[language].EMPLOYEE_ID} - `}</Typography>
          <Typography sx={styleData.profileData}>{` ${technicianDetails?.employeeExternalId}`}</Typography>
        </Box>
      </Box>
    </ListItem>
  );
};

const profileCommon = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { technicianDetails, setProfileImage, profileImage, isEditOpen } = props;
  return (
    <Box sx={{ display: "flex", gap: "25rem", marginBottom: "25px" }}>
      <List sx={{ width: "100%", minWidth: 360, display: "flex", paddingBottom: "0", paddingTop: "0" }}>
        {nameAndImageComponent(technicianDetails, setProfileImage, profileImage, isEditOpen, language)}
        {!isEditOpen && (
          <ListItem sx={{ justifyContent: "end", padding: "0" }}>
            <Button
              disableRipple
              onClick={props.handleEdit}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                p: 0,
                justifyContent: "end",
                "&:hover": { backgroundColor: "transparent" }
              }}
            >
              <img src={EditAction} />
            </Button>
          </ListItem>
        )}
      </List>
    </Box>
  );
};

export default profileCommon;
