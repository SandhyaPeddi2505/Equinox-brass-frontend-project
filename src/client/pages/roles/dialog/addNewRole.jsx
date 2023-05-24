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
import { isUndefined } from "lodash";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";
import { getCachedUser } from "@config/msal-auth";

export default function AddNewRoleDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const { open, setopen } = props;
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

  const handleSelectPermission = (dt) => {
    console.log(dt);
    setSelectedRoles((pdt) => [...dt]);
  };

  const onSubmit = (data) => {
    const userId = getCachedUser().username;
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
        userId,
        role: "MEMBER"
      },
      asyncRequest: true
    };

    if (selectedRoles.length === 0) return;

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
        <Paper variant="outlined" sx={RolesStyles().backgroundColor}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={RolesStyles().dialogBorder}>
              <DialogTitle id="responsive-dialog-title" sx={RolesStyles().backgroundColor}>
                <Box sx={{ display: "flex", justifyContent: "space-between", marginLeft: "4px", marginRight: "1px" }}>
                  <Typography component="span" sx={RolesStyles().dialogTitle}>
                    {locales[language].ADD_NEW_ROLE}
                  </Typography>
                  <CloseIcon onClick={closeDialog} sx={RolesStyles().dialogClose}></CloseIcon>
                </Box>
              </DialogTitle>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={RolesStyles().dialogDivider}></Divider>
              </Box>
              <DialogContent sx={RolesStyles().backgroundColor}>
                <Box sx={{ mb: 3 }}>
                  <TextFieldInput
                    isRequired
                    type={"text"}
                    control={control}
                    id="roleName"
                    label={locales[language].ROLE.concat(" ", locales[language].NAME)}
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
                    label={locales[language].ROLE.concat(" ", locales[language].DESCRIPTION)}
                    variant="outlined"
                    fullWidth
                    sx={{ marginTop: "12px" }}
                    pattern={{ value: REGEX.ALPHABATES, message: errorMessage.validText }}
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
              <DialogActions sx={{ display: "flex", justifyContent: "center" }}>
                <Button autoFocus onClick={closeDialog} sx={RolesStyles().cancelRoleButton}>
                  {locales[language].CANCEL}
                </Button>
                <Button type="submit" onClick={validationMessage} autoFocus sx={RolesStyles().addRoleButton}>
                  {locales[language].ADD_ROLE}
                </Button>
              </DialogActions>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}
