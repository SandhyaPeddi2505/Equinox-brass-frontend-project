import React from "react";
import { Grid, Box, Typography, Tooltip } from "@mui/material";
import ClientStyles from "../../ClientStyleConstants";
import { DataGrid } from "@mui/x-data-grid";
import moment from "moment";
import { useSelector } from "react-redux";
import { locales } from "@translations";
import { getDateFormatByCountry } from "@utils/date";
import { getSelectedCountryCode } from "@utils/common";
function engagementInfo(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const { coachingNotes, engagementData } = props;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const columnsData = [
    {
      field: "createdOn",
      headerName: "Created On",
      minWidth: 150,
      renderCell: (params) => {
        const createdOn = params?.row?.createdOn;
        return (
          <>
            <Box>{moment(createdOn).format(dateFormat)}</Box>
          </>
        );
      }
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1,
      renderCell: (params) => {
        const description = params?.row?.description;
        return (
          <>
            <Tooltip title={description}>
              <span
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                {description}
              </span>
            </Tooltip>
          </>
        );
      }
    }
  ];
  const rendarCoachingNotes = () => {
    if (coachingNotes.length > 0) {
      return (
        <Grid item lg={12} mg={12}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].COACHING_NOTES}
            </Typography>
          </Box>
          <Box component="div" sx={{ height: 400 }}>
            <DataGrid
              rows={coachingNotes.map((row, index) => ({ ...row, id: index }))}
              columns={columnsData}
              initialState={{
                pagination: { paginationModel: { pageSize: 25 } }
              }}
              getRowId={(row) => row.id}
              rowsPerPageOptions={[25, 50, 100]}
              sx={{ borderLeft: "0", borderRight: "0", borderRadius: "0" }}
              disableRowSelectionOnClick
            />
          </Box>
        </Grid>
      );
    }
  };
  return (
    <>
      <Box sx={ClientStyles().engagementDataInfo}>
        <Typography sx={ClientStyles().profileDataTitle}>{locales[language].ENGAGEMENT_INFO}</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].CHECKIN}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData.checkinEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={2} md={2}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].GROUPFIT}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData?.groupFitnessEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={2} md={2}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].PERSONALTRAINING}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData?.personalTrainingEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={2} md={2}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].PILATES}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {engagementData?.pilatesEngagement || "--"}
            </Typography>
          </Box>
        </Grid>
        <Grid item lg={3} md={3}>
          <Box sx={{ marginTop: "32px" }}>
            <Typography variant="subtitle2" sx={ClientStyles().profileDataLabel}>
              {locales[language].ANCILLARY}
            </Typography>
            <Typography variant="subtitle2" sx={ClientStyles().profileData}>
              {`$ ${engagementData?.totalAncillarySpendInDollars || "--"}`}
            </Typography>
          </Box>
        </Grid>
      </Grid>
      <Grid container spacing={2} sx={{ marginBottom: "32px" }}>
        {rendarCoachingNotes()}
      </Grid>
    </>
  );
}

export default engagementInfo;
