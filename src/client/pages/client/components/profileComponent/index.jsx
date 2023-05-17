import { AssignmentIndOutlined, BusinessCenterOutlined } from "@mui/icons-material";
import { Box, Button, Divider, Grid, IconButton, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, genders, successMessage, DATE_CONFIG, CONSTANTS } from "@config/app-config";
import { DATE_CONFIG, REGEX, errorMessage, genders, successMessage } from "@config/app-config";
import React, { lazy, useEffect, useState } from "react";
import { getClientDetails, updateClientDetails } from "@redux/slices/client/details.slice";
import { getDateTime, getDateUtc } from "@utils/date";
import { useDispatch, useSelector } from "react-redux";

import ClientStyles from "../../ClientStyleConstants";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import ClientStyles from "../../ClientStyleConstants";
import { showSnackBar } from "@redux/slices/global";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { locales } from "@translations";
import moment from "moment";
import { Edit, Delete } from "@mui/icons-material";
import FileUpload from "react-mui-fileuploader";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import MenuItem from "@mui/material/MenuItem";
import SuccessDialog from "./successDialog";
import ImageUploadDialog from "./fileUploadDialog";
import dialogUserImg from "@assets/images/user-img.png";
import ServiceStyles from "../../ClientStyleConstants";
import { getDateTime, getDateUtc } from "@utils/date";
const PersonalDetails = lazy(() => import("./personalDetails"));
const MembershipData = lazy(() => import("./membershipData"));
const CardOnFile = lazy(() => import("./cardonFile"));
import { locales } from "@translations";
import moment from "moment";
import { showSnackBar } from "@redux/slices/global";

const PersonalDetails = lazy(() => import("./personalDetails"));
const MembershipData = lazy(() => import("./membershipData"));
const CardOnFile = lazy(() => import("./cardonFile"));

export default function profile() {
  const clientId = "1342"; // keeping constant as of now
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const detailsData = useSelector((state) => state.clientDetails.data);
  const [enableEdit, setEnableEdit] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editProfileImage, setEditProfile] = useState(false);
  const [deleteProfileImage, setDeleteProfile] = useState(false);
  const [updatedProfileImage, setProfileImage] = useState(null);
  const personalDetails = detailsData.personalDetails || {};
  const membershipData = detailsData.membershipData || {};
  const cardOnFileData = detailsData.cardOnFile || [];
  useEffect(() => {
    if (Object.keys(detailsData).length === 0) {
      dispatch(getClientDetails(clientId));
    }
  }, []);
  const formValues = {
    profileImage: personalDetails.profileImage,
    firstName: personalDetails.firstName,
    lastName: personalDetails.lastName,
    clientId: personalDetails.clientId,
    status: personalDetails.status,
    defaultLocation: personalDetails.defaultLocation,
    phone: personalDetails.phone,
    alternatePhone: personalDetails.alternatePhone,
    email: personalDetails.email,
    alternateEmail: personalDetails.alternateEmail,
    dob:
      moment(personalDetails.birthdate).format(DATE_CONFIG.DATE_FORMAT) ||
      moment(personalDetails.dob).format(DATE_CONFIG.DATE_FORMAT),
    gender: personalDetails.gender,
    personalAddress: personalDetails.personalAddress,
    city: personalDetails.city,
    state: personalDetails.state,
    country: personalDetails.country,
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
    const payload = {};
    // commented this code as it needs to be tested with real API
    // data.profileImage = updatedProfileImage;
    payload.personalDetails = data;
    payload.membershipData = detailsData.membershipData;
    payload.cardOnFile = detailsData.cardOnFile;
    payload.id = detailsData.id;
    dispatch(updateClientDetails(payload))
      .unwrap()
      .then((response) => {
        setShowModal(!showModal);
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
  return (
    <>
      {!enableEdit ? (
        <>
          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <Typography variant="h6">{locales[language].PERSONAL_DETAILS}</Typography>
            <IconButton color="secondary" onClick={setEditOpen} aria-label="edit">
              <EditOutlinedIcon />
            </IconButton>
          </Box>
          <PersonalDetails personalDetails={personalDetails} />
          <Divider></Divider>
          <MembershipData membershipData={membershipData} />
          <Divider></Divider>
          <CardOnFile cardOnFileData={cardOnFileData} enableEdit={enableEdit} />
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                <Typography variant="h6">{locales[language].PERSONAL_DETAILS}</Typography>
              </Box>
            </Grid>
            <Grid item lg={12}>
              <Box sx={ClientStyles().userHeaderBoxContent}>
                <Box>
                  <img src={dialogUserImg} alt="logo-icon" style={ClientStyles().profileImageStyle} />
                  <Box sx={ClientStyles().userHeaderBoxContent}>
                    <Button
                      onClick={setEditProfileImage}
                      sx={{
                        borderColor: (theme) => theme.palette.header.contrastText,
                        color: (theme) => theme.palette.header.contrastText
                      }}
                    >
                      <Edit />
                    </Button>
                    <Button
                      onClick={setDeleteProfileImage}
                      sx={{
                        borderColor: (theme) => theme.palette.header.contrastText,
                        color: (theme) => theme.palette.header.contrastText
                      }}
                    >
                      <Delete />
                    </Button>
                  </Box>
                </Box>
                <Box>
                  <Typography sx={ClientStyles().profileTypography}>
                    {`${personalDetails.firstName} ${personalDetails.lastName}`}
                    <br />
                    <Box sx={{ display: "flex", mt: 1 }}>
                      <Typography sx={ClientStyles().userHeaderContent}>
                        {locales[language].CLIENT_ID} - <span style={{ color: "rgba(35, 36, 41, 1)" }}>{personalDetails.clientId}</span>
                      </Typography>
                    </Box>
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item lg={3}>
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
            <Grid item lg={3}>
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
            <Grid item lg={3}>
              <Controller
                name="defaultLocation"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].DEFAULT_LOCATION}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.defaultLocation}
                    helperText={errors.defaultLocation ? errors.defaultLocation.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="phone"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].PHONE_NUMBER}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.phone}
                    helperText={errors.phone ? errors.phone.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="alternatePhone"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.PHONE_NUMBER, message: errorMessage.validPhoneNumber }
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ALTERNATE_PHONE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.alternatePhone}
                    helperText={errors.alternatePhone ? errors.alternatePhone.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.Email, message: errorMessage.validEmail }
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
            <Grid item lg={3}>
              <Controller
                name="alternateEmail"
                control={control}
                rules={{
                  required: errorMessage.Required,
                  pattern: { value: REGEX.Email, message: errorMessage.validEmail }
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
            <Grid item lg={3}>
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
            <Grid item lg={3}>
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
                    value={String(field?.value.toLowerCase())}
                    helperText={errors.gender ? errors.gender.message : null}
                  >
                    {genders &&
                      genders.map((option) => (
                        <MenuItem key={option.key} value={option.value} sx={{ minWidth: "100%" }}>
                          {option.label}
                        </MenuItem>
                      ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item lg={9}>
              <Controller
                name="personalAddress"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].PERSONAL_ADDRESS}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.personalAddress}
                    helperText={errors.personalAddress ? errors.personalAddress.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="country"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].COUNTRY}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.country}
                    helperText={errors.country ? errors.country.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="state"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].STATE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.state}
                    helperText={errors.state ? errors.state.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="city"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].CITY}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.city}
                    helperText={errors.city ? errors.city.message : null}
                  />
                )}
              />
            </Grid>
            <Grid item lg={3}>
              <Controller
                name="zipCode"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ZIP_CODE}
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    error={!!errors.zipCode}
                    helperText={errors.zipCode ? errors.zipCode.message : null}
                  />
                )}
              />
            </Grid>
          </Grid>
          <Divider></Divider>
          <MembershipData membershipData={membershipData} />
          <Divider></Divider>
          <CardOnFile cardOnFileData={cardOnFileData} enableEdit={enableEdit} />
          <Box sx={{ display: "flex", justifyContent: "end", marginTop: "32px" }}>
            <Button
              sx={{
                color: (theme) => theme.palette.button.main,
                bgackgroundColor: (theme) => theme.palette.button.contrastText,
                border: 1,
                borderColor: (theme) => theme.palette.button.main,
                mr: 2
              }}
              onClick={setEditOpen}
            >
              {locales[language].CANCEL}
            </Button>
            <Button
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
              type="submit"
            >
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
