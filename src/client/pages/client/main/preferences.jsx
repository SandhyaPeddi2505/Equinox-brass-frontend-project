import { Box, Button, Grid, IconButton, Paper, Typography } from "@mui/material";

import ClientStyles from "../ClientStyleConstants";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import HomeIcon from "@assets/images/svg/homeIcon.svg";
import React from "react";

export default function preferences() {
  return (
    <>
      <Box sx={{ textAlign: "end", marginBottom: "12px" }}>
        <Button
          autoFocus
          sx={{
            bgcolor: (theme) => theme.palette.button.main,
            color: (theme) => theme.palette.button.contrastText,
            "&:hover": {
              bgcolor: (theme) => theme.palette.button.main
            }
          }}
        >
          Add Preference
        </Button>
      </Box>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Box sx={ClientStyles().parentBoxMeta}>
            <Paper variant="outlined" sx={ClientStyles().clientPaper}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <Box sx={{ display: "flex", justifyContent: "space-around", mt: 2 }}>
                  <Typography sx={ClientStyles().cardTitle}>Dallas Market Place</Typography>
                  <img src={HomeIcon} style={ClientStyles().homeIcon} />
                </Box>
                <Box sx={{ mt: 1 }}>
                  <IconButton color="secondary" aria-label="edit">
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="secondary" aria-label="edit">
                    <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                  </IconButton>
                </Box>
              </Box>

              <hr></hr>
              <Typography sx={ClientStyles().cardSubTitle}>Practitioner Preferences</Typography>
              <Box sx={{ marginTop: "15px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  BODYCARE
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Kristen Williams
                </Typography>
              </Box>
              <Box sx={{ marginTop: "12px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  SKINCARE
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Kristen Joseph Reynolds
                </Typography>
              </Box>
              <Box sx={{ marginTop: "12px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  SPECIALITIES
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Any
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Grid>
        <Grid item lg={4}>
          <Box sx={ClientStyles().parentBoxMeta}>
            <Paper variant="outlined" sx={ClientStyles().clientPaper}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography sx={ClientStyles().cardTitle}>Princeton</Typography>
                </Box>
                <Box sx={{ mt: 1 }}>
                  <IconButton color="secondary" aria-label="edit">
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="secondary" aria-label="edit">
                    <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                  </IconButton>
                </Box>
              </Box>

              <hr></hr>
              <Typography sx={ClientStyles().cardSubTitle}>Practitioner Preferences</Typography>
              <Box sx={{ marginTop: "15px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  BODYCARE
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Kristen Williams
                </Typography>
              </Box>
              <Box sx={{ marginTop: "12px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  SKINCARE
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Kristen Joseph Reynolds
                </Typography>
              </Box>
              <Box sx={{ marginTop: "12px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  SPECIALITIES
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Any
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Grid>
        <Grid item lg={4}>
          <Box sx={ClientStyles().parentBoxMeta}>
            <Paper variant="outlined" sx={ClientStyles().clientPaper}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <Box sx={{ display: "flex", mt: 2 }}>
                  <Typography sx={ClientStyles().cardTitle}>Highland Park</Typography>
                </Box>
                <Box sx={{ mt: 1 }}>
                  <IconButton color="secondary" aria-label="edit">
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="secondary" aria-label="edit">
                    <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                  </IconButton>
                </Box>
              </Box>

              <hr></hr>
              <Typography sx={ClientStyles().cardSubTitle}>Practitioner Preferences</Typography>
              <Box sx={{ marginTop: "15px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  BODYCARE
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Kristen Williams
                </Typography>
              </Box>
              <Box sx={{ marginTop: "12px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  SKINCARE
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Kristen Joseph Reynolds
                </Typography>
              </Box>
              <Box sx={{ marginTop: "12px" }}>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesDataLabel}>
                  SPECIALITIES
                </Typography>
                <Typography variant="subtitle2" sx={ClientStyles().preferencesData}>
                  Any
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
