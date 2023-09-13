import { Box, Paper, Tab, Typography, Tabs, Button } from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import ClientHistory from "@pages/client/main/history";
import ServicePackage from "@pages/client/main/servicePackage";
import Notes from "@pages/client/main/notes";
import ClientStyles from "@pages/client/ClientStyleConstants";
import Profile from "./profileComponent/index";
import { REDUX_KEYS, Permission, constants } from "@config/app-config";
import TabContext from "@mui/lab/TabContext";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import { fetchSharingOptionsListing, fetchGetNoteType, fetchAllnotes } from "@redux/slices/notesSlice";
import leftBackArrow from "@assets/images/svg/left-back-arrow.svg";
import ClientPreferences from "@pages/client/preferences";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { useNavigate, useParams } from "react-router-dom";
import { emitter } from "@utils/emitter";
import Backdrop from "@components/loader";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import QuickBookAppointment from "./quickBookAppointment";
import { decryptBase64ToJSONArray } from "@utils/common.js";
import { isEmpty } from "lodash";
import { client as CLIENTPATH } from "@routes/routePaths";
import { renderMemberStatus } from "@utils/calender";

const Client = (props) => {
  const navigate = useNavigate();
  const { clientId } = useParams();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const [isLoading, setIsLoading] = useState(false);
  const detailsData = useSelector((state) => state.clientDetails?.data?.data);

  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const sharingOptions = useSelector((state) => state.notesReducer.SharingOptionsListing.data.data);
  const noteTypes = useSelector((state) => state.notesReducer.NoteTypeListing.data.data);
  const notesList = useSelector((state) => state.notesReducer.NotesListing.data.data);

  const [isOpenAppointmentDialog, setIsOpenAppointmentDialog] = useState(false);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasManageSOAPNotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ManageSOAPnotes)
  );

  const hasViewSOAPnotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ViewSOAPnotes)
  );
  const hasViewnotes = selectedSpaLocation?.roles.some((role) =>
    role.accessDetails?.some((access) => access.accessName === Permission?.ViewNotes)
  );
  let notesListData = notesList?.filter((note) => note.type === 2);
  if (hasViewnotes && (hasManageSOAPNotes || hasViewSOAPnotes)) {
    notesListData = notesList;
  }

  useEffect(() => {
    const onClickMethod = () => {
      setIsOpenAppointmentDialog(true);
    };
    const btnAttr = {
      pageHeader: "Client",
      title: locales[language].QUICK_BOOK,
      onClickMethod,
      disabled: !detailsData,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);
  const isSkipRun = useRef(true);
  useEffect(() => {
    if (isSkipRun.current) {
      isSkipRun.current = false;
      return;
    }
    setIsLoading(true);
    dispatch(getClientDetails(clientId))
      .then(() => {
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
    dispatch(fetchSharingOptionsListing());
    dispatch(fetchGetNoteType());
    dispatch(fetchAllnotes(clientId));
  }, []);
  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const personalDetails = detailsData;

  const handleAppointmentSuccess = () => {
    setIsOpenSuccessPopup(true);
    setIsOpenAppointmentDialog(false);
  };
  const renderNotesAsPermission = () => {
    return (
      <Notes
        clientId={clientId}
        sharingOptions={sharingOptions}
        noteTypes={noteTypes}
        notesList={hasViewnotes && notesListData}
        hidefilter={hasViewnotes && (hasManageSOAPNotes || hasViewSOAPnotes)}
        viewOnlyGeneralNotes={!(hasManageSOAPNotes || hasViewSOAPnotes)}
        manageSoapNotes={hasManageSOAPNotes}
        viewSoapNotes={hasViewSOAPnotes}
      />
    );
  };
  return (
    <>
      {!isLoading ? (
        <>
          {isOpenSuccessPopup && (
            <SuccessPopUp
              open={isOpenSuccessPopup}
              onClose={() => setIsOpenSuccessPopup(false)}
              successData={successData}
            />
          )}
          {isOpenAppointmentDialog && !isEmpty(detailsData) && (
            <QuickBookAppointment
              clientDetails={detailsData}
              isOpen={isOpenAppointmentDialog}
              onClose={() => setIsOpenAppointmentDialog(false)}
              handleAppointmentSuccess={handleAppointmentSuccess}
              setSuccessData={(data) => setSuccessData(data)}
              isOpenSuccessPopup={isOpenSuccessPopup}
              setIsOpenSuccessPopup={setIsOpenSuccessPopup}
              successData={successData}
            />
          )}
          <Button onClick={() => navigate(CLIENTPATH)} disableRipple sx={ClientStyles().backButton}>
            <img src={leftBackArrow} style={{ marginRight: "8px" }} />
            {locales[language].BACK}
          </Button>
          <Box sx={ClientStyles().tabPanelPaper}>
            <Paper variant="outlined" sx={ClientStyles().clientPaper}>
              <Box sx={{ width: "100%", height: "inherit", typography: "body1" }}>
                <Box sx={ClientStyles().userHeaderBoxContent}>
                  <img src={personalDetails?.profileImage} alt="logo-icon" style={ClientStyles().profileImageStyle} />
                  <Typography sx={ClientStyles().profileTypography}>
                    {`${personalDetails?.firstName} ${personalDetails?.lastName}`}
                    <br />
                    <Box sx={{ display: "flex", mt: 1 }}>
                      <Typography sx={ClientStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID} -{" "}
                        <span style={{ color: "rgba(35, 36, 41, 1)", marginRight: 15 }}>
                          {personalDetails?.externalId}
                        </span>
                      </Typography>

                      <Typography sx={ClientStyles().userHeaderContent}>
                        {renderMemberStatus(personalDetails?.membershipStatus)}
                      </Typography>
                    </Box>
                  </Typography>
                </Box>
                <TabContext value={activeTab}>
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <Tabs value={activeTab} onChange={handleChange}>
                      <Tab label={locales[language].PROFILE} value="1" />
                      <Tab label={locales[language].PREFERENCES} value="2" />
                      <Tab label={locales[language].HISTORY} value="3" />
                      <Tab label={locales[language].SERVICE_PACKAGES} value="4" />
                      <Tab label={locales[language].INTAKE_FORM} value="5" />
                      <Tab label={locales[language].NOTES} value="6" />
                    </Tabs>
                  </Box>
                  <TabPanel value="1">
                    <Profile />
                  </TabPanel>
                  <TabPanel value="2">
                    <ClientPreferences currentClientId={detailsData?.externalId} setIsLoading={setIsLoading} />
                  </TabPanel>
                  <TabPanel value="3">
                    <ClientHistory setIsLoading={setIsLoading} />
                  </TabPanel>
                  <TabPanel value="4">
                    <ServicePackage setIsLoading={setIsLoading} />
                  </TabPanel>
                  <TabPanel value="5">Intake Form</TabPanel>
                  <TabPanel value="6">{renderNotesAsPermission()}</TabPanel>
                </TabContext>
              </Box>
            </Paper>
          </Box>
        </>
      ) : (
        <Backdrop open={isLoading} />
      )}
    </>
  );
};
export default Client;
