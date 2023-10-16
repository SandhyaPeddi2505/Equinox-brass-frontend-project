import { Box, Button, Dialog, DialogContent, DialogContentText, Divider, Grid, Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { deletePreference, getPreferences } from "@redux/slices/client/preferences.slice";
import { useDispatch, useSelector } from "react-redux";

import AddEditPreferencesDialog from "@pages/client/preferences/addEditPreferencesDialog";
import ClientStyles from "../ClientStyleConstants";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import DeleteAction from "@assets/images/svg/deleteAction.svg";
import EditAction from "@assets/images/svg/editAction.svg";
import HomeAction from "@assets/images/svg/homeIcon.svg";
import { find as _find, isEmpty } from "lodash";
import exclaimationIcon from "@assets/images/svg/exclaimation-icon.svg";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import Backdrop from "@components/loader";

export default function Preferences(props) {
  const { currentClientId } = props;
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const [confirmDeleteData, setConfirmDeleteData] = useState();
  const [prefDialogState, setPrefDialogState] = useState(false);
  const [preferencesList, setPreferencesList] = useState([]);
  const [formEditMode, setFormEditMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [clientPrefData, setClientPrefData] = useState();
  const [refreshList, setRefreshList] = useState(true);

  const handleEditPreferences = (prefID) => {
    setFormEditMode(true);
    setPrefDialogState(true);

    const clientPref = _find(preferencesList, { locationId: prefID });

    const practitioners = clientPref?.preferences.map((item) => {
      return {
        groupID: item?.groupId,
        practitionerID: item?.pracitioner || item?.anyPractioner,
        clientPreferenceId: item?.clientPreferenceId
      };
    });

    setClientPrefData({ locationID: prefID, practitioners });
  };

  useEffect(() => {
    return () => {
      setPreferencesList([]);
    };
  }, []);

  useEffect(() => {
    if (refreshList && currentClientId) {
      setIsLoading(true);
      dispatch(getPreferences(currentClientId))
        .unwrap()
        .then((resp) => {
          setPreferencesList(resp.data);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
        });

      setRefreshList(false);
    }
  }, [refreshList, currentClientId]);

  // DELETE PREFERENCE BY PREF ID
  const handleDelete = (pref) => {
    setConfirmDeleteData(null);
    pref.locationId = pref.id;
    pref.clientId = currentClientId;
    setIsLoading(true);
    dispatch(deletePreference(pref))
      .then((resp) => {
        setRefreshList(true);
        // setRefreshList(false);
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
        setIsLoading(false);
      })
      .catch((err) => {
        // setRefreshList(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  };

  const handlePrefDialog = () => {
    setPrefDialogState(!prefDialogState);
    setFormEditMode(false);
  };

  const practitionerPrefBlock = (data) => {
    let practitionerPref = data?.practitionerName;
    if (isEmpty(data?.practitionerName)) {
      practitionerPref = data?.anyPractioner;
    }
    return (
      <Box sx={{ marginTop: "24px" }} key={data.id}>
        <Typography variant="subtitle2" sx={{ color: (theme) => theme.palette.secondary.grey }}>
          {data.serviceGroupName || "NA"}
        </Typography>
        <Typography variant="subtitle2">{practitionerPref}</Typography>
      </Box>
    );
  };

  return (
    <>
      {!isLoading ? (
        <>
          <Box sx={{ textAlign: "end", marginBottom: "12px" }}>
            <Button autoFocus onClick={handlePrefDialog} sx={CommonStyleConstants().saveChangesButton}>
              {locales[language].ADD_PREF}
            </Button>
          </Box>
          <Grid container spacing={3}>
            {preferencesList?.length ? (
              preferencesList?.map((preference) => {
                return (
                  <Grid item lg={4} md={4} key={preference.locationId}>
                    <Box sx={ClientStyles().parentBoxMeta}>
                      <Paper variant="outlined" sx={ClientStyles().clientPaper}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
                          <Box sx={{ display: "flex" }}>
                            <Typography sx={ClientStyles().cardTitle}>{preference.locationName}</Typography>
                            {preference.locationId === 1 && (
                              <img src={HomeAction} style={{ marginLeft: "8px", height: "18px", width: "17px" }} />
                            )}
                          </Box>
                          <Box>
                            <img
                              src={EditAction}
                              onClick={() => {
                                handleEditPreferences(preference.locationId);
                              }}
                              style={{ marginRight: "16px", cursor: "pointer" }}
                              alt="Edit-Icon"
                            />
                            <img
                              src={DeleteAction}
                              onClick={() =>
                                setConfirmDeleteData({
                                  id: preference.locationId,
                                  locationName: preference.locationName
                                })
                              }
                              style={{ cursor: "pointer" }}
                              alt="Delete-Icon"
                            />
                          </Box>
                        </Box>

                        <Divider></Divider>
                        <Typography variant="body1" mt={3} sx={ClientStyles().profileDataTitle}>
                          {locales[language].PRACTITIONER_PREFS}
                        </Typography>
                        {preference.preferences.map((pref) => practitionerPrefBlock(pref))}
                      </Paper>
                    </Box>
                  </Grid>
                );
              })
            ) : (
              <Grid item lg={12} md={12}>
                {"No Data"}
              </Grid>
            )}
          </Grid>

          <AddEditPreferencesDialog
            open={prefDialogState}
            handleClose={handlePrefDialog}
            formEditMode={formEditMode}
            currentClientId={currentClientId}
            clientPrefData={clientPrefData}
            setRefreshList={setRefreshList}
          />

          <Dialog open={confirmDeleteData} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
            <DialogContent>
              <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
                <img src={exclaimationIcon} height="70" style={{ marginTop: "20px" }} />
                <Typography
                  variant="h6"
                  sx={{ marginBottom: "16px", fontWeight: "500", marginTop: " 20px", color: "#242424" }}
                >
                  {locales[language].ARE_YOU_SURE}
                </Typography>
                <Typography variant="subtitle1" sx={{ marginBottom: "42px" }}>
                  {locales[language].DELETE_PREF_LOC}
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: "bold", display: "inline-block", marginLeft: "5px" }}
                  >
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
                    textTransform: "capitalize",
                    "&:hover": {
                      borderColor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].NO}
                </Button>
                <Button
                  autoFocus
                  onClick={() => handleDelete(confirmDeleteData)}
                  sx={{
                    width: "150px",
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    textTransform: "capitalize",
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].YES}
                </Button>
              </DialogContentText>
            </DialogContent>
          </Dialog>
        </>
      ) : (
        <Backdrop open={isLoading} />
      )}
    </>
  );
}
