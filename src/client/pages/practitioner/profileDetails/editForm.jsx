import { Box, Button, Container, DialogActions, DialogContent, Grid, TextField, Typography } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { REGEX, errorMessage, GENDERS, successMessage } from "@config/app-config";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import CommonStyleConstants from "../../../components/CommonStyleConstants";
import MenuItem from "@mui/material/MenuItem";
import PersonalInfoIcon from "@assets/images/svg/personal-Info-Icon.svg";
import ProfessionalInfoIcon from "@assets/images/svg/professional-Info-Icon.svg";
import { getCachedUser } from "@config/msal-auth.js";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { styleData } from "../practitionerStyles";
import { updateTechnicianDetailsData } from "@redux/slices/technicianSlice";

const details = (props) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const { getData } = props;
  const { technicianDetails } = props;
  const formValues = {
    firstName: technicianDetails?.firstName || "",
    lastName: technicianDetails?.lastName || "",
    phoneNumber: technicianDetails?.phoneList[0]?.phoneNumber || "",
    email: technicianDetails?.email || "",
    alternatePhoneNo: technicianDetails?.phoneList[0]?.alternatePhoneNo || "",
    alternateEmail: technicianDetails?.alternateEmail || "",
    gender: "",
    joiningDate: technicianDetails?.joiningDate || "",
    license: technicianDetails?.license || "",
    manager: technicianDetails?.manager || ""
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
    const payload = {
      employeeId: technicianDetails?.employeeId,
      firstName: data?.firstName,
      lastName: data?.lastName,
      middleName: technicianDetails?.middleName,
      email: data?.email,
      gender: data?.gender,
      dob: technicianDetails?.dob,
      phoneList: [
        {
          phoneId: technicianDetails?.phoneList[0]?.phoneId,
          phoneNumber: data?.phoneNumber,
          alternatePhoneNo: data?.alternatePhoneNo,
          phoneNumberType: technicianDetails?.phoneList[0]?.phoneNumberType,
          employeeId: technicianDetails?.phoneList[0]?.employeeId,
          createdBy: technicianDetails?.phoneList[0]?.createdBy,
          createdOn: technicianDetails?.phoneList[0]?.createdOn,
          modifiedBy: technicianDetails?.phoneList[0]?.modifiedBy,
          modifiedOn: technicianDetails?.phoneList[0]?.modifiedOn
        }
      ],
      isActive: technicianDetails?.isActive,
      activeFromDate: technicianDetails?.activeFromDate,
      activeToDate: technicianDetails?.activeFromDate,
      joiningDate: data?.joiningDate || technicianDetails?.joiningDate,
      alternateEmail: data?.alternateEmail,
      license: data?.license,
      employeeRole: data?.employeeRole,
      manager: data?.manager,
      createdOn: technicianDetails?.createdOn,
      modifiedOn: technicianDetails?.modifiedOn,
      createdBy: technicianDetails?.createdBy,
      modifiedBy: getCachedUser().username,
      locationId: technicianDetails?.locationId,
      locations: technicianDetails?.locations?.map((item) => item.id),
      addressList: technicianDetails?.addressList?.map((item) => {
        return {
          addressId: item.addressId,
          addressLine1: item.addressLine1,
          addressLine2: item.addressLine2,
          addressType: item.addressType,
          asyncRequest: item.asyncRequest,
          city: item.city,
          country: item.country,
          createdBy: item.createdBy,
          createdOn: item.createdOn,
          employeeId: item.employeeId,
          ignoreWarnings: item.ignoreWarnings,
          modifiedBy: item.modifiedBy,
          modifiedOn: item.modifiedOn,
          state: item.state,
          validationOnly: item.validationOnly,
          zip: item.zip
        };
      })
    };

    dispatch(updateTechnicianDetailsData(payload))
      .unwrap()
      .then((response) => {
        props.handleEdit();
        getData();
        dispatch(
          showSnackBar({
            open: true,
            message: successMessage.employeeDetailsUpdate,
            type: "success"
          })
        );
      })
      .catch((err) => {
        props.handleEdit();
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
  const rowData = {};

  return (
    <Container>
      <Grid container spacing={3}>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "30px" }}>
                <img src={PersonalInfoIcon} />
                <Typography sx={styleData.profileDataTitle}>{locales[language].PERSONAL_INFORMATION}</Typography>
              </Box>
            </Grid>
            <Grid item lg={6} md={6}>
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
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.firstName}
                    helperText={errors.firstName ? errors.firstName.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={6} md={6}>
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
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.lastName}
                    helperText={errors.lastName ? errors.lastName.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={4} md={4}>
              <Controller
                name="phoneNumber"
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
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.phoneNumber}
                    helperText={errors.phoneNumber ? errors.phoneNumber.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={4} md={4}>
              <Controller
                name="alternatePhoneNo"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ALTERNATE_PHONE}
                    variant="outlined"
                    fullWidth
                    margin="dense"
                    size="medium"
                    width="100%"
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={4} md={4}>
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
                    sx={{ minWidth: "100%" }}
                    select
                    variant="outlined"
                    fullWidth
                    margin="dense"
                    size="small"
                    width="100%"
                    error={!!errors.gender}
                    label={locales[language].GENDER}
                    value={String(field?.value)}
                    helperText={errors.gender ? errors.gender.message : null}
                    SelectProps={styleData.dropdownBackground}
                  >
                    {GENDERS &&
                      GENDERS.map((option) => (
                        <MenuItem
                          key={option.id}
                          value={option.id}
                          sx={(CommonStyleConstants().selectListItem, { minWidth: "100%" })}
                        >
                          {option.name}
                        </MenuItem>
                      ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item lg={6} md={6}>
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
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.email}
                    helperText={errors.email ? errors.email.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={6} md={6}>
              <Controller
                name="alternateEmail"
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].ALTERNATE_EMAIL}
                    variant="outlined"
                    fullWidth
                    margin="dense"
                    size="medium"
                    width="100%"
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={12}>
              <Box sx={{ display: "flex", direction: "row", gap: "0.5rem", marginTop: "20px" }}>
                <img src={ProfessionalInfoIcon} />
                <Typography sx={styleData.profileDataTitle}>{locales[language].PROFESSIONAL_INFORMATION}</Typography>
              </Box>
            </Grid>
            <Grid item lg={4} md={4}>
              <Controller
                name="joiningDate"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].JOINING_DATE}
                    variant="outlined"
                    fullWidth
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.joiningDate}
                    helperText={errors.joiningDate ? errors.joiningDate.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={4} md={4}>
              <Controller
                name="license"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].LICENCE}
                    variant="outlined"
                    fullWidth
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.license}
                    helperText={errors.license ? errors.license.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item lg={4} md={4}>
              <Controller
                name="manager"
                control={control}
                rules={{
                  required: errorMessage.Required
                }}
                defaultValue=""
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={locales[language].MANAGER}
                    variant="outlined"
                    fullWidth
                    margin="dense"
                    size="medium"
                    width="100%"
                    error={!!errors.manager}
                    helperText={errors.manager ? errors.manager.message : null}
                    inputProps={{
                      style: {
                        height: "12px"
                      }
                    }}
                  />
                )}
              />
            </Grid>
          </Grid>

          <Box sx={{ textAlign: "end" }}>
            <Button
              sx={{
                color: (theme) => theme.palette.button.main,
                bgackgroundColor: (theme) => theme.palette.button.contrastText,
                border: 1,
                padding: "8px 28px",
                borderColor: (theme) => theme.palette.button.main,
                textTransform: "capitalize",
                mr: 3
              }}
              onClick={props.handleEdit}
              mr={1}
              type="submit"
            >
              Cancel
            </Button>
            <Button sx={CommonStyleConstants().saveChangesButton} type="submit">
              Save
            </Button>
          </Box>
        </form>
      </Grid>
    </Container>
  );
};

export default details;
