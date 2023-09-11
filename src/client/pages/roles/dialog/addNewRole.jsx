import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Typography
} from "@mui/material";
import { REGEX, errorMessage } from "@config/app-config";
import React, { useState } from "react";
import { createUserRolesData, getUserRolesData } from "@redux/slices/userRoleData";
import { useDispatch, useSelector } from "react-redux";

import CloseIcon from "@mui/icons-material/Close";
import RolesStyles from "../main/rolesStyleConstants";
import SelectUnselectChips from "@components/selectUnselectChips";
import TextFieldInput from "@components/textField";
import { getCachedUser } from "@config/msal-auth";
import { isUndefined } from "lodash";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";

export default function AddNewRoleDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const { open, setopen, setIsLoading } = props;
  const [message, setMessage] = useState(false);

  const closeDialog = () => {
    setopen(false);
    reset();
    setMessage();
  };

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    }
  });

  const [selectedRoles, setSelectedRoles] = useState();
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;

  const handleSelectPermission = (dt) => {
    setSelectedRoles((pdt) => [...dt]);
  };

  const onSubmit = (data) => {
    const accessIds = selectedRoles.map(({ key: accessId, value: accessName }) => ({
      accessId,
      accessName,
      accessDescription: "",
      applicationId: 1,
      active: true
    }));
    const rolesData = {
      role: {
        roleId: 1,
        roleName: data.roleName,
        roleDescription: data.roleDescription,
        accessDetails: [...accessIds],
        applicationId: 1
      },
      createdBy: {
        userId: createdBy,
        role: "MEMBER"
      },
      asyncRequest: true
    };

    if (selectedRoles.length === 0) return;

    setIsLoading(true);
    dispatch(createUserRolesData(rolesData))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].ROLE.concat(" ", locales[language].CREATED, " ", locales[language].SUCCESSFULLY),
            type: "success"
          })
        );
        dispatch(getUserRolesData());
        reset();
        closeDialog();
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getUserRolesData());
        setIsLoading(false);
      });
  };

  const validationMessage = () => {
    if (isUndefined(selectedRoles)) {
      setSelectedRoles([]);
    }
  };

  return (
    <>
      <Dialog
        fullWidth
        maxWidth="md"
        open={open}
        aria-labelledby="responsive-dialog-title"
        sx={RolesStyles().dialogSize}
      >
        <Paper variant="outlined" sx={RolesStyles().dialogBackground}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={RolesStyles().dialogBorder}>
              <DialogTitle
                id="responsive-dialog-title"
                sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, borderRadius: "8px" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginLeft: "4px",
                    marginRight: "1px"
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "14px",
                      fontWeight: "bold",
                      color: (theme) => theme.palette.header.titleColor
                    }}
                  >
                    {locales[language].ADD_NEW_ROLE}
                  </Typography>
                  <CloseIcon onClick={closeDialog} sx={RolesStyles().dialogClose}></CloseIcon>
                </Box>
              </DialogTitle>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={RolesStyles().dialogDivider}></Divider>
              </Box>
              <DialogContent sx={RolesStyles().backgroundColor}>
                <Box sx={{ marginBottom: "24px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="roleName"
                    label={
                      <span
                        style={{
                          fontWeight: "400",

                          fontSize: "12px",

                          color: "#CCCCCC",

                          "&:hover": { color: "#000" }
                        }}
                      >
                        {locales[language].ROLE.concat(" ", locales[language].NAME)}
                      </span>
                    }
                    variant="outlined"
                    fullWidth
                    sx={{ marginBottom: "12px" }}
                    pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
                  />
                </Box>
                <Box sx={{ marginBottom: "15px" }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="roleDescription"
                    label={
                      <span
                        style={{
                          fontWeight: "400",

                          fontSize: "12px",

                          color: "#CCCCCC",

                          "&:hover": { color: "#000" }
                        }}
                      >
                        {locales[language].ROLE.concat(" ", locales[language].DESCRIPTION)}
                      </span>
                    }
                    variant="outlined"
                    fullWidth
                    sx={{ marginTop: "12px" }}
                    pattern={[
                      { value: REGEX.ALPHABATES, message: errorMessage.validText },
                      { value: REGEX.NUMERIC, message: errorMessage.validText }
                    ]}
                  />
                </Box>
                <Box>
                  <Typography sx={RolesStyles().assignPermissionLbl}>{locales[language].ASSIGN_PERMISSIONS}</Typography>
                  <Typography sx={RolesStyles().assignPermissionAtleastLbl}>
                    {locales[language].TO_CREATE_ATLEAST_ONE_PERMISSION}
                  </Typography>
                </Box>

                {selectedRoles && selectedRoles?.length === 0 ? (
                  <Typography variant="body2" sx={RolesStyles().assignPermissionAtleastOne}>
                    {locales[language].ATLEAST_ONE_PERMISSION}
                  </Typography>
                ) : (
                  ""
                )}
                <SelectUnselectChips
                  assignedText={locales[language].ASSIGN_PERMISSIONS}
                  selectText={null}
                  assignedData={[]}
                  selectData={props.permissions}
                  addForm={false}
                  formChipsState={true}
                  setSelectedData={handleSelectPermission}
                  assignButtonText="Assign Permission"
                />
              </DialogContent>
              <Box sx={RolesStyles().dialogActionBox}>
                <Button autoFocus onClick={closeDialog} sx={RolesStyles().cancelRoleButton}>
                  {locales[language].CANCEL}
                </Button>
                <Button type="submit" onClick={validationMessage} autoFocus sx={RolesStyles().addRoleButton}>
                  {locales[language].ADD_ROLE}
                </Button>
              </Box>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}
