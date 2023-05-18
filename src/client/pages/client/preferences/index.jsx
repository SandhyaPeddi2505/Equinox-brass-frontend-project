import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  Paper,
  Typography,
  Dialog,
  DialogContent,
  DialogContentText
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import exclaimationIcon from "@assets/images/svg/exclaimation-icon.svg";

// import ConfirmDialog from "@components/dialog/confirmDialog";
import AddEditPreferencesDialog from "@pages/client/preferences/addEditPreferencesDialog";
import { showSnackBar } from "@redux/slices/global";
import { deletePreference, getPreferences } from "@redux/slices/client/preferences.slice";
import { locales } from "@translations";
import ClientStyles from "../ClientStyleConstants";

export default function Preferences() {
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [confirmDeleteData, setConfirmDeleteData] = useState();
  const [prefDialogState, setPrefDialogState] = useState(false);
  const [preferencesList, setPreferencesList] = useState([]);
  const [formEditMode, setFormEditMode] = useState(false);

  const clientPrefData = {
    locationID: 3,
    practitioners: [
      { groupID: 1, practitionerID: 2 },
      { groupID: 2, practitionerID: 4 }
    ]
  };

  useEffect(() => {
    dispatch(getPreferences())
      .unwrap()
      .then((resp) => {
        setPreferencesList(resp.mainList);
      });
  }, []);

  // DELETE PREFERENCE BY PREF ID
  const handleDelete = (prefID) => {
    setConfirmDeleteData(null);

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
    setFormEditMode(false);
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
                      <Typography variant="h6">{preference.locationName}</Typography>
                      {preference.id === 1 && <HomeOutlinedIcon></HomeOutlinedIcon>}
                    </Box>
                    <Box>
                      <IconButton
                        color="secondary"
                        aria-label="edit"
                        onClick={() => {
                          setFormEditMode(true);
                          setPrefDialogState(true);
                        }}
                      >
                        <EditOutlinedIcon />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        aria-label="delete"
                        onClick={() =>
                          setConfirmDeleteData({ id: preference.id, locationName: preference.locationName })
                        }
                      >
                        <DeleteOutlinedIcon sx={{ color: (theme) => theme.palette.error.main }} />
                      </IconButton>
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

      <AddEditPreferencesDialog
        open={prefDialogState}
        handleClose={handlePrefDialog}
        formEditMode={formEditMode}
        clientPrefData={clientPrefData}
      />

      {/* <ConfirmDialog
        open={confirmDeleteData}
        onClose={() => setConfirmDeleteData(null)}
        btnTxt={locales[language].YES}
        onSave={() => handleDelete(confirmDeleteData)}
      >
        <Box component="div" sx={{ mt: 2, p: 2 }}>
          {locales[language].DELETE_RECORD}
        </Box>
      </ConfirmDialog> */}

      <Dialog open={confirmDeleteData} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            <img src={exclaimationIcon} height="70" style={{ marginTop: "20px" }} />
            <Typography
              variant="h6"
              sx={{ marginBottom: "16px", fontWeight: "500", marginTop: " 20px", color: "#242424" }}
            >
              Are you sure?
            </Typography>
            <Typography variant="subtitle1" sx={{ marginBottom: "42px" }}>
              You want to delete your preferred loction
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", display: "inline-block", marginLeft: "5px" }}>
                {confirmDeleteData?.locationName}
              </Typography>
            </Typography>

            <Button
              onClick={() => setConfirmDeleteData(null)}
              sx={{
                border: "1px solid",
                marginRight: "20px",
                width: "150px",
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                "&:hover": {
                  borderColor: (theme) => theme.palette.button.main
                }
              }}
            >
              No
            </Button>
            <Button
              autoFocus
              onClick={() => handleDelete(confirmDeleteData)}
              sx={{
                width: "150px",
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
            >
              Yes
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
}
