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
    setSelectedRoles((pdt) => [...dt]);
  };

  const onSubmit = (data) => {
    if (selectedRoles.length === 0) return;

    const rolesData = {
      ...data,
      accessIds: [...selectedRoles]
    };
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
        sx={{ width: "700px", margin: "auto" }}
      >
        <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ border: "1px solid #EEE", m: 3 }}>
              <DialogTitle
                id="responsive-dialog-title"
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Typography
                  component="span"
                  sx={{ fontSize: "14px", fontWeight: "bold", color: (theme) => theme.palette.header.titleColor }}
                >
                  {locales[language].ADD_NEW_ROLE}
                </Typography>
                <CloseIcon
                  onClick={closeDialog}
                  sx={{ color: (theme) => theme.palette.secondary.main, float: "right", mt: 0.5 }}
                ></CloseIcon>
              </DialogTitle>
              <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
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
                  <Typography variant="body2" sx={{ color: (theme) => theme.palette.error.main, fontSize: "11px" }}>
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
                <Button
                  autoFocus
                  onClick={closeDialog}
                  sx={{
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    border: 1,
                    mt: 4,
                    mb: 3,

                    pl: 3,
                    pr: 3
                  }}
                >
                  {locales[language].CANCEL}
                </Button>
                <Button
                  type="submit"
                  onClick={validationMessage}
                  autoFocus
                  sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    mt: 4,
                    mb: 3,
                    pl: 3,
                    pr: 3
                  }}
                >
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
