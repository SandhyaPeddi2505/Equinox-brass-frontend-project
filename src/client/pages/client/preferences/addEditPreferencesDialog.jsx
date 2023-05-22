import "../index.scss";

import { Button, Container, Dialog, DialogActions, DialogContent, DialogContentText, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { addPreference, editPreference, getPrefFormData } from "@redux/slices/client/preferences.slice";
import { useDispatch, useSelector } from "react-redux";

import AddLocationPreference from "@pages/client/preferences/locationPreferenceTab";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import SelectPractitionerPreference from "@pages/client/preferences/practitionersPreferenceTab";
import Stepper from "@components/stepper";
import { find as _find } from "lodash";
import dialogStyle from "../ClientStyleConstants";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";

const AddNewPreference = ({ open, handleClose, formEditMode, clientPrefData }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  // FORM DATA FOR DROPDOWNS AND RADIO
  const [formInputs, setFormInputs] = useState([]);
  const [formSelected, setFormSelected] = useState({ location: "", practitioners: [] });
  const [operationDialog, setOperationDialog] = useState(false);

  useEffect(() => {
    dispatch(getPrefFormData())
      .unwrap()
      .then((resp) => {
        setFormInputs(resp);
      });
  }, []);

  useEffect(() => {
    if (formEditMode) {
      const locationObj = _find(formInputs?.allLocations, { id: clientPrefData?.locationID });
      setFormSelected({
        location: locationObj ? locationObj.locationName : "",
        practitioners: clientPrefData.practitioners
      });
    }
  }, [formInputs, formEditMode]);

  const handleSetOperationDialog = (m, msgStr) => {
    const msg = formEditMode ? locales[language].UPDATED : locales[language].SAVED;

    setOperationDialog({
      open: true,
      message: locales[language].CLIENT.concat(
        " ",
        locales[language].PREFERENCE,
        " ",
        msg,
        " ",
        locales[language].SUCCESSFULLY
      )
    });
  };

  const handleSubmitPreference = () => {
    let msgStr = "";

    if (!formSelected.location) {
      msgStr = locales[language].LOCATION;
    }
    if (!formSelected.practitioners.length) {
      msgStr = msgStr ? msgStr + " & " + locales[language].PRACTITIONER : locales[language].PRACTITIONER;
    }
    if (!formSelected.practitioners.length) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].PLEASE.concat(" ", locales[language].SELECT) + msgStr,
          type: "error"
        })
      );

      return;
    }

    dispatch(formEditMode ? editPreference(formSelected) : addPreference(formSelected))
      .unwrap()
      .then((resp) => handleSetOperationDialog())
      .catch((err) => handleSetOperationDialog(err));

    handleClose();
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SELECT.concat(" ", locales[language].LOCATION),
      renderComponent: (
        <AddLocationPreference
          locations={formInputs?.allLocations}
          setFormSelected={setFormSelected}
          formSelected={formSelected}
          setLoading={setLoading}
          formEditMode={formEditMode}
          preferredLocationID={clientPrefData?.locationID}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].SELECT.concat(" ", locales[language].PRACTITIONER),
      renderComponent: (
        <SelectPractitionerPreference
          groupwisePractitioners={formInputs?.groupwisePractitioners}
          setFormSelected={setFormSelected}
          formSelected={formSelected}
          formEditMode={formEditMode}
          preferredData={clientPrefData?.practitioners}
        />
      )
    }
  ];

  return (
    <>
      <Dialog
        open={open}
        loading={isLoading}
        maxWidth={dialogStyle().dialogBoxMaxWidth}
        PaperProps={dialogStyle().dialogBoxPaperProps}
        fullWidth
      >
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Stepper
            stepDefinations={stepDefinations}
            handleClose={handleClose}
            savePersonalDetails={{}}
            submitButtonText={locales[language].SAVE}
            submitButtonCallBack={handleSubmitPreference}
            showBackButton={true}
          />
        </Container>
      </Dialog>
      <Dialog open={operationDialog.open} loading={isLoading} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center", marginTop: "30px" }}>
            <img src={successDialogIcon} height="150" />
            <Typography
              variant="h6"
              sx={{
                marginTop: "30px",
                marginBottom: "30px",
                fontWeight: "600",
                fontSize: "18px",
                color: (theme) => theme.palette.header.groupText
              }}
            >
              {operationDialog.message}
            </Typography>

            <Button
              autoFocus
              onClick={() => setOperationDialog(!operationDialog)}
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                padding: "8px 28px",
                textTransform: "capitalize",
                marginBottom: "25px",
                marginRight: "5px",
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
            >
              {locales[language].DONE}
            </Button>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddNewPreference;
