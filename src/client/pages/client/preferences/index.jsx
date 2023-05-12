import { Box, Button, Grid, IconButton, Paper, Typography } from "@mui/material";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ConfirmDialog from "@components/dialog/confirmDialog";
import ClientStyles from "@pages/client/ClientStyleConstants";

import { locales } from "@translations";
import { useDispatch, useSelector } from "react-redux";
import { showSnackBar } from "@redux/slices/global";
import { deletePreference } from "@redux/slices/client/preferences.slice";
import React, { useState } from "react";
import ServiceStyles from "../ClientStyleConstants";

export default function Preferences() {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [confirmDeleteID, setConfirmDeleteID] = useState();

  // DELETE PREFERENCE BY PREF ID
  const handleDelete = (prefID) => {
    setConfirmDeleteID(null);

    console.log("🖖 ~ file: index.jsx:16 ~ handleDelete ~ prefID:", prefID);

    dispatch(deletePreference(prefID))
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].PREFERENCE.concat(
              " ",
              locales[language].DELETED,
              " ",
              locales[language].SUCCESSFULLY
            ),
            type: "success"
          })
        );
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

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
                  <IconButton color="secondary" aria-label="delete" onClick={() => setConfirmDeleteID(1)}>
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
                  <IconButton color="secondary" aria-label="delete" onClick={() => setConfirmDeleteID(2)}>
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
                  <IconButton color="secondary" aria-label="delete" onClick={() => setConfirmDeleteID(3)}>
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

      <ConfirmDialog
        open={confirmDeleteID}
        onClose={() => setConfirmDeleteID(null)}
        btnTxt={locales[language].YES}
        onSave={() => handleDelete(confirmDeleteID)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog>
    </>
  );
}
