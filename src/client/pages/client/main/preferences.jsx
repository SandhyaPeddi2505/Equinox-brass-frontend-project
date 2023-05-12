import { Box, Button, Grid, IconButton, Paper, Typography } from "@mui/material";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import React from "react";
import ServiceStyles from "../ClientStyleConstants";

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
          <Box sx={ServiceStyles().parentBoxMeta}>
            <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">Dallas Market</Typography>
                  <IconButton color="secondary" aria-label="edit">
                    <HomeOutlinedIcon></HomeOutlinedIcon>
                  </IconButton>
                </Box>
                <Box>
                  <IconButton color="secondary" aria-label="edit">
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="secondary" aria-label="edit">
                    <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                  </IconButton>
                </Box>
              </Box>

              <hr></hr>
              <Typography variant="body1" sx={{ marginTop: "24px" }}>
                Practitioner Preferences
              </Typography>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  BODYCARE
                </Typography>
                <Typography variant="subtitle2">Kristen Williams</Typography>
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  SKINCARE
                </Typography>
                <Typography variant="subtitle2">Kristen Joseph Reynolds</Typography>
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  SPECIALITIES
                </Typography>
                <Typography variant="subtitle2">Any</Typography>
              </Box>
            </Paper>
          </Box>
        </Grid>
        <Grid item lg={4}>
          <Box sx={ServiceStyles().parentBoxMeta}>
            <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">Princeton</Typography>
                </Box>
                <Box>
                  <IconButton color="secondary" aria-label="edit">
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="secondary" aria-label="edit">
                    <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                  </IconButton>
                </Box>
              </Box>

              <hr></hr>
              <Typography variant="body1" sx={{ marginTop: "24px" }}>
                Practitioner Preferences
              </Typography>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  BODYCARE
                </Typography>
                <Typography variant="subtitle2">Kristen Williams</Typography>
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  SKINCARE
                </Typography>
                <Typography variant="subtitle2">Kristen Joseph Reynolds</Typography>
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  SPECIALITIES
                </Typography>
                <Typography variant="subtitle2">Any</Typography>
              </Box>
            </Paper>
          </Box>
        </Grid>
        <Grid item lg={4}>
          <Box sx={ServiceStyles().parentBoxMeta}>
            <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                <Box sx={{ display: "flex" }}>
                  <Typography variant="h6">Highland Park</Typography>
                </Box>
                <Box>
                  <IconButton color="secondary" aria-label="edit">
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="secondary" aria-label="edit">
                    <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                  </IconButton>
                </Box>
              </Box>

              <hr></hr>
              <Typography variant="body1" sx={{ marginTop: "24px" }}>
                Practitioner Preferences
              </Typography>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  BODYCARE
                </Typography>
                <Typography variant="subtitle2">Kristen Williams</Typography>
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  SKINCARE
                </Typography>
                <Typography variant="subtitle2">Kristen Joseph Reynolds</Typography>
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
                  SPECIALITIES
                </Typography>
                <Typography variant="subtitle2">Any</Typography>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
