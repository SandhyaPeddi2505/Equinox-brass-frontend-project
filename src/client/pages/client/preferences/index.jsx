import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Grid, Box, Paper, Button, Typography, IconButton } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ConfirmDialog from "@components/dialog/confirmDialog";
import AddPreferencesDialog from "@pages/client/dialog/addNewPrefernce.jsx";

import ServiceStyles from "../ClientStyleConstants";
import { REDUX_KEYS } from "@config/app-config";
import { showSnackBar } from "@redux/slices/global";
import { getPreferences, deletePreference } from "@redux/slices/client/preferences.slice";
import { locales } from "@translations";

export default function Preferences() {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const preferences = useSelector((store) => store[REDUX_KEYS.CLIENT_PREFERENCE]).data;
  console.log("🖖 ~ file: index.jsx:20 ~ Preferences :", preferences.mainList);

  const [confirmDeleteID, setConfirmDeleteID] = useState();
  const [prefDialogState, setPrefDialogState] = useState(false);
  const [preferencesList, setPreferencesList] = useState([]);

  useEffect(() => {
    dispatch(getPreferences())
      .unwrap()
      .then((resp) => {
        setPreferencesList(resp.mainList);
        console.log("🖖 ~ file: index.jsx:29 ~ .then ~ resp:", resp);
      });
    // setPreferencesList(preferences.mainList);
  }, []);

  useEffect(() => {
    console.log("List", preferencesList);
  }, [preferencesList]);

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

  const handlePrefDialog = () => {
    setPrefDialogState(!prefDialogState);
  };

  const practitionerPrefBlock = (data) => {
    return (
      <Box sx={{ marginTop: "24px" }} key={data.id}>
        <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
          {data.serviceGroup}
        </Typography>
        <Typography variant="subtitle2">{data.practitionerName ? data.practitionerName : "Any"}</Typography>
      </Box>
    );
  };

  return (
    <>
      <Box sx={{ textAlign: "end", marginBottom: "12px" }}>
        <Button
          autoFocus
          onClick={handlePrefDialog}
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
        {preferencesList?.map((preference) => {
          return (
            <Grid item lg={4} key={preference.id}>
              <Box sx={ServiceStyles().parentBoxMeta}>
                <Paper variant="outlined" sx={ServiceStyles().servicePaper}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                    <Box sx={{ display: "flex" }}>
                      <Typography variant="h6">{preference.locationName}</Typography>
                      {preference.id === 1 && <HomeOutlinedIcon></HomeOutlinedIcon>}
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
                  {preference.preferences.map((pref) => practitionerPrefBlock(pref))}
                </Paper>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      <AddPreferencesDialog open={prefDialogState} serviceGroup={[]} handleClose={() => console.log(111)} />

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
