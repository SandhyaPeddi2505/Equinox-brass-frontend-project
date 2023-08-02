import { Box, Button, Divider, Grid, IconButton, TextField, Typography } from "@mui/material";
import { CONSTANTS, DATE_CONFIG, REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import { Controller, useForm } from "react-hook-form";
import React, { lazy, useEffect, useState } from "react";
import { getClientDetails, updateClientDetails } from "@redux/slices/client/details.slice";
import { useDispatch, useSelector } from "react-redux";

import ClientStyles from "../../ClientStyleConstants";
import CommonStyleConstants from "../../../../components/CommonStyleConstants";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import DeleteBlueAction from "@assets/images/svg/delete-icon-blue.svg";
import EditAction from "@assets/images/svg/editAction.svg";
import EditBlueAction from "@assets/images/svg/edit-icon-blue.svg";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ImageUploadDialog from "./fileUploadDialog";
import MenuItem from "@mui/material/MenuItem";
import SuccessDialog from "./successDialog";
import dialogUserImg from "@assets/images/user-img.png";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import { locationsList } from "@redux/slices/locations.slice";
import { masterList } from "@redux/slices/master.slice";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";
import { useParams } from "react-router-dom";

const PersonalDetails = lazy(() => import("./personalDetails"));
const EngagementInfo = lazy(() => import("./engagementInfo"));
const CardOnFile = lazy(() => import("./cardonFile"));
const CountryAndState = lazy(() => import("./countryAndState"));
const createdBy = getCachedUser().username;

export default function profile() {
  const { clientId } = useParams();
  const clientID = clientId || "1342"; // keeping constant as of now
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const profileData={

    "status": "Success",

    "data": {

        "clientId": "2110041479",

        "prefix": "Mr",

        "firstName": "Garvit",

        "lastName": "Chandna",

        "middleName": null,

        "email": "shruti@gmail.com",

        "gender": "Male",

        "createdBy": null,

        "createdOn": null,

        "modifiedBy": null,

        "modifiedOn": null,

        "isActive": null,

        "lastVisited": null,

        "profileImage": "https://stag-member-photo.equinox.com/photos/2110041479/2110041479.png?Expires=1691100458&Signature=CbQlLkP9elOeHcld0~2ZXkzk8AFWUh-9C3WeWf-D55GpplGo8VzU4yH66cSalhtpRWQg~wf1XVefzLbTha11z8Ov16wldzmfLkbp8E5AzJqYI73EzHCAXOxEJTvyqDgyNzTkdSwGApQiBCgYITVP7sUaQ-1mLo4qbsIt77z-q-qxKlroaO49xtu9qhInnTDGieYAZzMWWCD2BYs0LNdd3saC5icmVR7TdKjq0wEa~mxFVGxbWoERukZLZ3c6Ys7--ZA7xBuXWbHNEc~0J-vBpa1zMfHjkvSdBs0y8fdTwsEPLVTbMaap~kQyf2piELdL0qFM3UQjen1se8RzTHgxKg__&Key-Pair-Id=APKAIW2TFE5EAMKGIDSA",

        "alternateEmail": "shrutiLatthe@gmail.comull",

        "alternatePhone": "(800) 999-5555",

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
  console.log('detailsData',detailsData);
  const [enableEdit, setEnableEdit] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editProfileImage, setEditProfile] = useState(false);
  const [deleteProfileImage, setDeleteProfile] = useState(false);
  const [updatedProfileImage, setProfileImage] = useState(null);
  const [locations, setLocations] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const personalDetails = detailsData || {};
  const engagementData = detailsData?.engagement || {};
  const cardOnFileData = detailsData?.cardOnFile || [];
  const [dataZip, setData] = useState("");

  useEffect(() => {
    if (localStorage.getItem("app_meta") === null) {
      dispatch(masterList())
        .unwrap()
        .then((response) => {
          localStorage.setItem("app_meta", JSON.stringify({ countries: response.data }));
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
    }
    dispatch(locationsList()).then((resp) => {
      setLocations(resp?.payload?.data);
    });
  }, []);

  useEffect(() => {
    setData(personalDetails?.zip);
  }, []);

  const formValues = {
    profileImage: personalDetails.profileImage,
    firstName: personalDetails.firstName,
    lastName: personalDetails.lastName,
    clientId: personalDetails.clientId,
    status: personalDetails.status,
    defaultLocation: personalDetails.defaultLocation,
    phoneNo: personalDetails?.phoneNo,
    alternatePhone: personalDetails.alternatePhone,
    email: personalDetails.email,
    alternateEmail: personalDetails.alternateEmail,
    dob:
      moment(personalDetails.birthDate).format(DATE_CONFIG.DATE_FORMAT) ||
      moment(personalDetails.birthDate).format(DATE_CONFIG.DATE_FORMAT),
    gender: personalDetails.gender,
    addressLine1: personalDetails.addressLine1 || "",
    city: personalDetails.cityId,
    state: personalDetails.stateId,
    country: personalDetails.countryId,
    zipCode: personalDetails.zip
  };
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: formValues,
    values: formValues
  });
  const onSubmit = (data) => {
    setIsLoading(true);
    const payload = {};
    // commented this code as it needs to be tested with real API
    // data.profileImage = updatedProfileImage;
    const myBirthDate = data.dob ? moment(data.dob).format(DATE_CONFIG.YEAR_DATE_FORMAT) : null;

    const updatePayload = {
      clientId: data?.clientId,
      prefix: null,
      firstName: data?.firstName,
      lastName: data?.lastName,
      middleName: null,
      email: data?.email,
      gender: data?.gender,
      createdBy: createdBy || "",
      createdOn: null,
      modifiedBy: null,
      modifiedOn: null,
      isActive: true,
      lastVisited: null,
      profileImage: null,
      alternateEmail: data?.alternateEmail,
      alternatePhone: data?.alternatePhone,
      phoneNo: data?.phoneNo,
      phoneNumberType: null,
      status: null,
      defaultLocation: data?.defaultLocation,
      birthDate: myBirthDate,
      membershipData: null,
      cardOnFile: [],
      addressLine1: data?.addressLine1 || "",
      cityId: data?.city,
      stateId: data?.state,
      countryId: data?.country,
      zip: dataZip
    };
    payload.personalDetails = data;
    payload.engagement = detailsData.engagement;
    payload.cardOnFile = detailsData.cardOnFile;
    payload.id = detailsData.id;
    dispatch(updateClientDetails(updatePayload))
      .unwrap()
      .then((response) => {
        setIsLoading(false);
        setShowModal(!showModal);
        dispatch(getClientDetails(clientID));
      })
      .catch((err) => {
        setIsLoading(false);
        setEditOpen();
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
  };
  const onError = (data) => {};
  const setEditOpen = () => {
    setEnableEdit(!enableEdit);
  };
  const setEditProfileImage = () => {
    setEditProfile(!editProfileImage);
  };
  const setDeleteProfileImage = () => {
    setDeleteProfile(!deleteProfileImage);
  };

  const setZipCode = (e) => {
    setData(e.target.value);
  };
  return (
    <>
      {!enableEdit ? (
        <>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <Typography sx={ClientStyles().profileDataTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
            <img src={EditAction} onClick={setEditOpen} style={{ cursor: "pointer" }} />
          </Box>
          <PersonalDetails personalDetails={personalDetails} />
          <Divider></Divider>
          <EngagementInfo engagementData={engagementData} />
          <Divider></Divider>
          <CardOnFile cardOnFileData={cardOnFileData} enableEdit={enableEdit} />
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
            <Grid item lg={12} md={12}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "0px" }}>
                <Typography sx={ClientStyles().profileDataTitle}>{locales[language].PERSONAL_DETAILS}</Typography>
              </Box>
            </Grid>
            <Grid item lg={12} md={12}>
              <Box sx={ClientStyles().userHeaderBoxContent}>
                <Box>
                  <img src={dialogUserImg} alt="logo-icon" style={ClientStyles().profileImageStyle} />
                  <Box sx={ClientStyles().userHeaderBoxContentEdit}>
                    <img src={EditBlueAction} onClick={setEditProfileImage} />
                    <img src={DeleteBlueAction} onClick={setDeleteProfileImage} style={{ marginRight: "4px" }} />
                  </Box>
                </Box>
                <Box>
                  <Typography sx={ClientStyles().profileTypography}>
                    {`${personalDetails.firstName} ${personalDetails.lastName}`}
                    <br />
                    <Box sx={{ display: "flex", mt: 1 }}>
                      <Typography sx={ClientStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID} -{" "}
                        <span style={{ color: "rgba(35, 36, 41, 1)" }}>{personalDetails.clientId}</span>
                      </Typography>
                    </Box>
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="firstName"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].FIRST_NAME}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.firstName}
                    helperText={errors.firstName ? errors.firstName.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="lastName"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].LAST_NAME}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.lastName}
                    helperText={errors.lastName ? errors.lastName.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="defaultLocation"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="outlined-select-currency"
                    sx={{ minWidth: "100%", mt: 2 }}
                    select
                    error={!!errors.defaultLocation}
                    label={locales[language].DEFAULT_LOCATION}
                    value={String(field?.value)}
                    helperText={errors.defaultLocation ? errors.defaultLocation.message : null}
                    SelectProps={ClientStyles().dropdownBackground}
                  >
                    {locations &&
                      locations.map((option) => (
                        <MenuItem key={option.id} value={option.name} sx={CommonStyleConstants().selectListItem}>
                          {option.name}
                        </MenuItem>
                      ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="phoneNo"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.ALTERPHONE_NUMBER, message: errorMessage.validPhoneNumber }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].PHONE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.phoneNo}
                    helperText={errors.phoneNo ? errors.phoneNo.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="alternatePhone"
                control={control}
                rules={{
                  pattern: { value: REGEX.ALTERPHONE_NUMBER, message: errorMessage.validPhoneNumber }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ALTERNATE_PHONE_NO}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.alternatePhone}
                    helperText={errors.alternatePhone ? errors.alternatePhone.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].EMAIL}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.email}
                    helperText={errors.email ? errors.email.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="alternateEmail"
                control={control}
                rules={{
                  pattern: { value: REGEX.EMAIL, message: errorMessage.validEmail }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ALTERNATE_EMAIL}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.alternateEmail}
                    helperText={errors.alternateEmail ? errors.alternateEmail.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="dob"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                render={({ field: { value, ...rest } }) => (
                  <DatePicker
                    value={moment(value)}
                    name={"dob"}
                    sx={{ width: "100%", mt: 2 }}
                    label={locales[language].DOB}
                    {...rest}
                    error={!!errors.dob}
                    helperText={errors.dob ? errors.dob.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3} md={3}>
              <Controller
                name="gender"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="outlined-select-currency"
                    sx={{ minWidth: "100%", mt: 2 }}
                    select
                    error={!!errors.gender}
                    label={locales[language].GENDER}
                    value={String(field?.value?.toLowerCase())}
                    helperText={errors.gender ? errors.gender.message : null}
                    SelectProps={ClientStyles().dropdownBackground}
                  >
                    {genders &&
                      genders.map((option) => (
                        <MenuItem key={option.key} value={option.value} sx={CommonStyleConstants().selectListItem}>
                          {option.label}
                        </MenuItem>
                      ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item lg={9} md={9}>
              <Controller
                name="addressLine1"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].PERSONAL_ADDRESS}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                  />
                )}
              />
            </Grid>
            <CountryAndState control={control} errors={errors} personalDetails={personalDetails} />
            <Grid item lg={3} md={3}>
              <Controller
                name="zipCode"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    value={dataZip}
                    label={locales[language].ZIP_CODE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    onChange={(e) => {
                      setZipCode(e);
                    }}
                  />
                )}
              />
            </Grid>
          </Grid>
          <Divider></Divider>
          <EngagementInfo engagementData={engagementData} />
          <Divider></Divider>
          <CardOnFile cardOnFileData={cardOnFileData} enableEdit={enableEdit} />
          <Box sx={{ display: "flex", justifyContent: "end", marginTop: "32px" }}>
            <Button
              disabled={isLoading}
              sx={{
                color: (theme) => theme.palette.button.main,
                bgackgroundColor: (theme) => theme.palette.button.contrastText,
                border: 1,
                padding: "8px 28px",
                borderColor: (theme) => theme.palette.button.main,
                textTransform: "capitalize",
                mr: 1
              }}
              onClick={setEditOpen}
            >
              {locales[language].CANCEL}
            </Button>
            <Button disabled={isLoading} sx={CommonStyleConstants().saveChangesButton} type="submit">
              {locales[language].SAVE}
            </Button>
          </Box>
        </form>
      )}
      {showModal && (
        <SuccessDialog open={showModal} setShowModal={setShowModal} showModal={showModal} setEditOpen={setEditOpen} />
      )}
      {editProfileImage && (
        <ImageUploadDialog
          open={editProfileImage}
          setProfileImage={setProfileImage}
          setEditProfileImage={setEditProfileImage}
          type={CONSTANTS.EDIT}
        />
      )}
      {deleteProfileImage && (
        <ImageUploadDialog
          open={deleteProfileImage}
          setProfileImage={setProfileImage}
          setDeleteProfileImage={setDeleteProfileImage}
          type={CONSTANTS.DELETE}
        />
      )}
    </>
  );
}
