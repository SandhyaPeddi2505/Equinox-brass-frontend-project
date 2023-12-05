import { Box, Grid, Paper, Typography } from "@mui/material";
import React, { lazy, useCallback, useEffect, useState } from "react";

import PersonalInfoIcon from "@assets/images/svg/personal-Info-Icon.svg";
import ProfessionalInfoIcon from "@assets/images/svg/professional-Info-Icon.svg";
import { emitter } from "@utils/emitter";
import { locales } from "@translations";
import { styleData } from "../practitionerStyles";
import { useSelector } from "react-redux";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";
import moment from "moment";

const EditForm = lazy(() => import("./editForm"));
const CommonProfile = lazy(() => import("./profileCommon"));

const ProfileDetails = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  // SETTING UP HEADER BUTTON
  useEffect(() => {
    emitter.setHeaderButtonAttr({
      onClickMethod: null,
      isVisible: true,
      pageHeader: locales[language].PRACTITIONER
    });
  }, [language]);

  const { technicianDetails, getData, timezone } = props;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const [payload, setPayload] = useState(technicianDetails);
  const [isEditOpen, setEditOpen] = useState(false);
  const profileData = useSelector((state) => state.techniciansSliceReducer.technicianData.data);
  const handleEdit = useCallback(() => {
    setEditOpen(!isEditOpen);
  });
  const setProfileImage = (image) => {
    payload.profileImage = image;
    setPayload(payload);
  };
  return (
    <>
      <Paper
        variant="outlined"
        sx={{
          padding: "24px",
          height: "100%",
          overflowY: "scroll",
          backgroundColor: (theme) => theme.palette.primary.contrastText,
          border: "1px solid",
          borderColor: (theme) => theme.palette.secondary.lightGrey,
          borderRadius: "8px"
        }}
      >
        <CommonProfile technicianDetails={technicianDetails} handleEdit={handleEdit} isEditOpen={isEditOpen} />
        {!isEditOpen && (
          <Grid container spacing={2}>
            <Grid item lg={12} md={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem" }}>
                <img src={PersonalInfoIcon} />
                <Typography sx={styleData.profileDataTitle}>{locales[language].PERSONAL_INFORMATION}</Typography>
              </Box>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].PHONE}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.phoneList[0]?.phoneNumber || "--"}</Typography>
            </Grid>
            <Grid item lg={8} md={8}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].ALTERNATE_PHONE_NUMBER}</Typography>
              <Typography sx={styleData.profileData}>
                {technicianDetails?.phoneList[0]?.alternatePhoneNo || "--"}
              </Typography>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].GENDER}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.gender || "--"}</Typography>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].EMAIL}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.email || "--"}</Typography>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].ALTERNATE_EMAIL}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.alternateEmail || "--"}</Typography>
            </Grid>
            <Grid item lg={12} md={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "8px" }}>
                <img src={ProfessionalInfoIcon} />
                <Typography sx={styleData.profileDataTitle}>{locales[language].PROFESSIONAL_INFORMATION}</Typography>
              </Box>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].JOINING_DATE}</Typography>
              <Typography sx={styleData.profileData}>
                {moment(new Date(technicianDetails?.joiningDate)).format(dateFormat) || "--"}
              </Typography>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].LICENCE}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.license || "--"}</Typography>
            </Grid>
            <Grid item lg={4} md={4}></Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].ROLE}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.employeeRole || "--"}</Typography>
            </Grid>
            <Grid item lg={4} md={4}>
              <Typography sx={styleData.profileDataLabel}>{locales[language].MANAGER}</Typography>
              <Typography sx={styleData.profileData}>{technicianDetails?.manager || "--"}</Typography>
            </Grid>
          </Grid>
        )}
        {isEditOpen && (
          <EditForm
            technicianDetails={technicianDetails}
            payload={payload}
            handleEdit={handleEdit}
            getData={getData}
            timezone={timezone}
          />
        )}
      </Paper>
    </>
  );
};

export default ProfileDetails;
