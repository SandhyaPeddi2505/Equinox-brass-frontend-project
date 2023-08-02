import { Box, Chip, Paper, Tab, Typography, Tabs, Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ClientHistory from "@pages/client/main/history";
import ServicePackage from "@pages/client/main/servicePackage";
import Notes from "@pages/client/main/notes";
import ClientStyles from "@pages/client/ClientStyleConstants";
import Profile from "./profileComponent/index";
import { MEMBERSHIP_TYPE, REDUX_KEYS, clientRoutes, Permission, constants } from "@config/app-config";
import TabContext from "@mui/lab/TabContext";
import { locales } from "@translations";
import TabPanel from "@mui/lab/TabPanel";
import { fetchSharingOptionsListing, fetchGetNoteType, fetchAllnotes } from "@redux/slices/notesSlice";
import dialogUserImg from "@assets/images/user-img.png";
import leftBackArrow from "@assets/images/svg/left-back-arrow.svg";
import ClientPreferences from "@pages/client/preferences";
import { getClientDetails } from "@redux/slices/client/details.slice";
import { useNavigate, useParams } from "react-router-dom";
import { emitter } from "@utils/emitter";
import Backdrop from "@components/loader";
import SuccessPopUp from "@pages/appointment/dialog/successPopup";
import QuickBookAppointment from "./quickBookAppointment";
import { get } from "lodash";
import { decryptBase64ToJSONArray } from "@utils/common.js";

import { client as CLIENTPATH } from "@routes/routePaths";

const Client = (props) => {
  const navigate = useNavigate();
  const { clientId } = useParams();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [activeTab, setActiveTab] = useState("1");
  const [isLoading, setIsLoading] = useState(false);

  const profileData={

    "status": "Success",

    "data": {

        "clientId": "2110041479",

        "prefix": "Mr",

        "firstName": "Garvit",

        "lastName": "Chandna",

        "middleName": null,

        "email": null,

        "gender": "Male",

        "createdBy": null,

        "createdOn": null,

        "modifiedBy": null,

        "modifiedOn": null,

        "isActive": null,

        "lastVisited": null,

        "profileImage": "https://stag-member-photo.equinox.com/photos/2110041479/2110041479.png?Expires=1691100458&Signature=CbQlLkP9elOeHcld0~2ZXkzk8AFWUh-9C3WeWf-D55GpplGo8VzU4yH66cSalhtpRWQg~wf1XVefzLbTha11z8Ov16wldzmfLkbp8E5AzJqYI73EzHCAXOxEJTvyqDgyNzTkdSwGApQiBCgYITVP7sUaQ-1mLo4qbsIt77z-q-qxKlroaO49xtu9qhInnTDGieYAZzMWWCD2BYs0LNdd3saC5icmVR7TdKjq0wEa~mxFVGxbWoERukZLZ3c6Ys7--ZA7xBuXWbHNEc~0J-vBpa1zMfHjkvSdBs0y8fdTwsEPLVTbMaap~kQyf2piELdL0qFM3UQjen1se8RzTHgxKg__&Key-Pair-Id=APKAIW2TFE5EAMKGIDSA",

        "alternateEmail": null,

        "alternatePhone": null,

        "phoneNo": "(800) 555-5555",

        "phoneNumberType": 3,

        "status": null,

        "defaultLocation": "Equinox Corporate",

        "birthDate": "1987-06-18",

        "membershipData": {

            "id": null,

            "clientId": 2110041479,

            "agreement": null,

            "startDate": null,

            "endDate": null,

            "accesses": null

        },

        "cardOnFile": [

            {

                "cardId": 11342268,

                "clientId": 2110041479,

                "cardType": "Visa",

                "cardNumber": "VC90202453370311111111"

            }

        ],

        "addressLine1": "4602 Patterson Street",

        "cityId": null,

        "stateId": 42,

        "countryId": 14,

        "zip": "08807",

        "isGuest": null,

        "membershipStatus": "MEMBER",

        "source": null,

        "engagement": {

            "checkinEngagement": "Occasional",

            "groupFitnessEngagement": "Non-user",

            "personalTrainingEngagement": "Inactive",

            "pilatesEngagement": "Not Activated",

            "totalAncillarySpendInDollars": "0.00"

        }

    },

    "count": 1

}
  const detailsData = profileData?.data;
  // const detailsData = useSelector((state) => state.clientDetails?.data?.data);

  const dispatch = useDispatch();
  const serviceDetails = useSelector((state) => state[REDUX_KEYS.SERVICE_DETAILS].data);
  const sharingOptions = useSelector((state) => state.notesReducer.SharingOptionsListing.data.data);
  const noteTypes = useSelector((state) => state.notesReducer.NoteTypeListing.data.data);
  const notesList = useSelector((state) => state.notesReducer.NotesListing.data.data);

  const [isOpenAppointmentDialog, setIsOpenAppointmentDialog] = useState(false);
  const [isOpenSuccessPopup, setIsOpenSuccessPopup] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasManageSOAPNotes = selectedSpaLocation.roles.some(role => 
  role.accessDetails?.some(access => access.accessName === Permission?.ManageSOAPnotes)
);

const hasViewSOAPnotes = selectedSpaLocation.roles.some(role => 
  role.accessDetails?.some(access => access.accessName === Permission?.ViewSOAPnotes)
);
let notesListData = notesList?.filter(note => note.type === 2);
if(hasManageSOAPNotes || hasViewSOAPnotes){
  notesListData =  notesList;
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
  useEffect(() => {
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
          notesList={notesListData}
          hidefilter={(hasManageSOAPNotes || hasViewSOAPnotes)}
          viewOnlyGeneralNotes={!(hasManageSOAPNotes || hasViewSOAPnotes)}
          manageSoapNotes={hasManageSOAPNotes}
          viewSoapNotes={hasViewSOAPnotes}
        />);
  }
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
          {isOpenAppointmentDialog && (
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
                          {personalDetails?.clientId}
                        </span>
                      </Typography>

                      <Typography sx={ClientStyles().userHeaderContent}>
                        {personalDetails?.status === MEMBERSHIP_TYPE.member && (
                          <Chip label={locales[language].MEMBER} size="small" sx={ClientStyles().profileChip}></Chip>
                        )}
                        {personalDetails?.status === MEMBERSHIP_TYPE.nonMember && (
                          <Chip
                            label={locales[language].NON_MEMBER}
                            size="small"
                            sx={ClientStyles().profileChipNonMember}
                          ></Chip>
                        )}
                        {(personalDetails?.status === MEMBERSHIP_TYPE.expired || personalDetails?.status === null) && (
                          <Chip
                            label={locales[language].EXPIRED}
                            size="small"
                            sx={ClientStyles().profileChipExpired}
                          ></Chip>
                        )}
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
                    <ClientPreferences currentClientId={detailsData?.clientId} setIsLoading={setIsLoading} />
                  </TabPanel>
                  <TabPanel value="3">
                    <ClientHistory setIsLoading={setIsLoading} />
                  </TabPanel>
                  <TabPanel value="4">
                    <ServicePackage setIsLoading={setIsLoading} />
                  </TabPanel>
                  <TabPanel value="5">Intake Form</TabPanel>
                  <TabPanel value="6">
                    {renderNotesAsPermission()}
                  </TabPanel>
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
