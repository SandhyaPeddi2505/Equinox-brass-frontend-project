import { Box, Button, Divider, Grid, IconButton, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { deletePreference, getPreferences } from "@redux/slices/client/preferences.slice";
import { useDispatch, useSelector } from "react-redux";

import AddPreferencesDialog from "@pages/client/dialog/addNewPrefernce.jsx";
import ClientStyles from "../ClientStyleConstants";
import ConfirmDialog from "@components/dialog/confirmDialog";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import EditAction from "@assets/images/svg/editAction.svg";
import HomeAction from "@assets/images/svg/homeIcon.svg";
import { REDUX_KEYS } from "@config/app-config";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";

export default function Preferences() {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const preferences = useSelector((store) => store[REDUX_KEYS.CLIENT_PREFERENCE]).data;

  const [confirmDeleteID, setConfirmDeleteID] = useState();
  const [prefDialogState, setPrefDialogState] = useState(false);
  const [preferencesList, setPreferencesList] = useState([]);

  useEffect(() => {
    dispatch(getPreferences())
      .unwrap()
      .then((resp) => {
        setPreferencesList(resp.mainList);
      });
  }, []);

  // DELETE PREFERENCE BY PREF ID
  const handleDelete = (prefID) => {
    setConfirmDeleteID(null);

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
          {locales[language].ADD_PREF}
        </Button>
      </Box>
      <Grid container spacing={2}>
        {preferencesList?.map((preference) => {
          return (
            <Grid item lg={4} key={preference.id}>
              <Box sx={ClientStyles().parentBoxMeta}>
                <Paper variant="outlined" sx={ClientStyles().clientPaper}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                    <Box sx={{ display: "flex" }}>
                      <Typography sx={ClientStyles().cardTitle}>{preference.locationName}</Typography>
                      {preference.id === 1 && (
                        <img src={HomeAction} style={{ marginLeft: "8px", height: "18px", width: "17px" }} />
                      )}
                    </Box>
                    <Box sx={{ mt: 1 }}>
                      <img src={EditAction} style={{ marginRight: "16px" }} />
                      <img src={DeleteAction} onClick={() => setConfirmDeleteID(1)} />
                    </Box>
                  </Box>

                  <Divider></Divider>
                  <Typography variant="body1" sx={{ marginTop: "24px" }}>
                    {locales[language].PRACTITIONER_PREFS}
                  </Typography>
                  {preference.preferences.map((pref) => practitionerPrefBlock(pref))}
                </Paper>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      <AddPreferencesDialog open={prefDialogState} serviceGroup={[]} handleClose={{}} />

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
