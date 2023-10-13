import "../index.scss";

import { Button, Container, Dialog, DialogContent, DialogContentText, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { addPreference, editPreference } from "@redux/slices/client/preferences.slice";
import { masterLocationList } from "@redux/slices/master.slice";
import { useDispatch, useSelector } from "react-redux";

import AddLocationPreference from "@pages/client/preferences/locationPreferenceTab";
import ClientStyles from "../ClientStyleConstants";
import SelectPractitionerPreference from "@pages/client/preferences/practitionersPreferenceTab";
import Stepper from "@components/stepper";
import { find as _find } from "lodash";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import { current } from "@reduxjs/toolkit";
import { getCachedUser } from "@config/msal-auth";

const AddNewPreference = ({ open, handleClose, formEditMode, currentClientId, clientPrefData, setRefreshList }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  // FORM DATA FOR DROPDOWNS AND RADIO
  const [allLocations, setAllLocations] = useState([]);
  const [groupwisePractitioners, setGroupwisePractitioners] = useState([]);
  const [formSelected, setFormSelected] = useState({ location: "", practitioners: [] });
  const [operationDialog, setOperationDialog] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    dispatch(masterLocationList())
      .unwrap()
      .then((resp) => {
        setAllLocations(resp.data);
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
  }, []);
  const [data, setData] = useState();
  useEffect(() => {
    if (formEditMode) {
      const locationObj = _find(allLocations, { id: clientPrefData?.locationID });
      setFormSelected({
        location: locationObj ? locationObj.name : "",
        practitioners: clientPrefData.practitioners,
        locationID: clientPrefData?.locationID
      });
      setData(clientPrefData?.locationID);
    }
  }, [allLocations, formEditMode]);

  const handleSetOperationDialog = () => {
    const msg = formEditMode ? locales[language].UPDATED : locales[language].ADDED;

    setOperationDialog({
      open: true,
      message: locales[language].NEW.concat(
        " ",
        locales[language].PREFERENCE,
        " ",
        msg,
        " ",
        locales[language].SUCCESSFULLY
      )
    });
  };

  const handleSubmitPreference = (proceed) => {
    let msgStr = "";
    if (currentStep === 0 && !formSelected.location) {
      msgStr = locales[language].LOCATION;
    } else {
      if (currentStep === 0 && formSelected.location) {
        typeof proceed === "function" && proceed();
        return false;
      } else if (currentStep === 1 && !formSelected.practitioners.length) {
        msgStr = msgStr ? msgStr + " & " + locales[language].PRACTITIONER : locales[language].PRACTITIONER;
      }
    }

    if (msgStr !== "") {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].PLEASE.concat(" ", locales[language].SELECT, " ") + msgStr,
          type: "error"
        })
      );
      return false;
    }

    setLoading(true);
    formSelected.createdBy = createdBy;
    const postPayload = formSelected?.practitioners.map((item) => {
      return {
        groupId: item.groupID,
        pracitioner: item.practitionerID || "ANY",
        locationId: formSelected?.locationID ? formSelected?.locationID : clientPrefData?.locationID,
        clientId: currentClientId,
        isActive: !!item.practitionerID,
        createdBy: formSelected.createdBy,
        clientPreferenceId: item.clientPreferenceId
      };
    });

    if (!formEditMode) delete postPayload.clientPreferenceId;

    dispatch(formEditMode ? editPreference(postPayload) : addPreference(postPayload))
      .unwrap()
      .then((resp) => {
        handleSetOperationDialog();
        setLoading(false);
      })
      .catch((err) => {
        setRefreshList(true);
        setLoading(false);
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].SELECT.concat(" ", locales[language].LOCATION),
      renderComponent: (
        <AddLocationPreference
          locations={allLocations}
          setFormSelected={setFormSelected}
          formSelected={formSelected}
          setLoading={setLoading}
          formEditMode={formEditMode}
          preferredLocationID={data}
        />
      )
    },
    {
      stepCount: 1,
      caption: locales[language].SELECT.concat(" ", locales[language].PRACTITIONER),
      renderComponent: (
        <SelectPractitionerPreference
          groupwisePractitioners={groupwisePractitioners}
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
        maxWidth={ClientStyles().dialogBoxMaxWidth}
        PaperProps={ClientStyles().dialogBoxPaperProps}
        fullWidth
      >
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Stepper
            stepDefinations={stepDefinations}
            handleClose={handleClose}
            submitButtonText={locales[language].SAVE}
            submitButtonCallBack={handleSubmitPreference}
            showBackButton={true}
            setCurrentStepInParent={setCurrentStep}
            isLoading={isLoading}
          />
        </Container>
      </Dialog>
      <Dialog open={operationDialog.open} loading={isLoading} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center", marginTop: "30px" }}>
            <img src={successDialogIcon} height="150" />
            <Typography variant="h6" sx={ClientStyles().operationDialogMsg}>
              {operationDialog.message}
            </Typography>

            <Button
              autoFocus
              onClick={() => {
                setOperationDialog(!operationDialog);
                setRefreshList(true);
                handleClose();
              }}
              sx={ClientStyles().doneSuccessModuleButton}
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
