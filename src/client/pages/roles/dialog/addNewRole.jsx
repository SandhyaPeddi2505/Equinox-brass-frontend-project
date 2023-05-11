import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
  Box,
  DialogTitle,
  Paper,
  Divider
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { createUserRolesData, getUserRolesData } from "@redux/slices/userRoleData";
import { showSnackBar } from "@redux/slices/global";
import TextFieldInput from "@components/textField";
import { errorMessage, successMessage, REGEX } from "@config/app-config";
import CloseIcon from "@mui/icons-material/Close";

import SelectUnselectChips from "@components/selectUnselectChips";
import { locales } from "@translations";
import { useEffect } from "react";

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

  const [selRoles, setSelRoles] = useState();

  // useEffect(() => {
  //   console.log("selRoles", selRoles, selRoles?.length);
  // }, [selRoles]);

  const handleSelectPermission = (dt) => {
    console.log(dt);
    setSelRoles((pdt) => [...dt]);
    // permissions = permissionData;
    // if (permissionData !== null) {
    //   setMessage(false);
    // }
  };

  const onSubmit = (data) => {
    if (selRoles.length === 0) return;

    const rolesData = {
      ...data,
      accessIds: [...selRoles]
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
    if (selRoles == undefined) {
      setSelRoles([]);
    }
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={open} aria-labelledby="responsive-dialog-title">
        <Paper
          variant="outlined"
          sx={{ margin: "24px", backgroundColor: (theme) => theme.palette.primary.contrastText }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogTitle
              id="responsive-dialog-title"
              sx={{
                backgroundColor: (theme) => theme.palette.primary.contrastText
              }}
            >
              <Typography component="span">{locales[language].ADD_NEW_ROLE}</Typography>
              <CloseIcon
                onClick={closeDialog}
                sx={{ color: (theme) => theme.palette.secondary.main, float: "right" }}
              ></CloseIcon>
            </DialogTitle>
            <Divider sx={{ borderBottomWidth: 1, width: "720px", margin: "auto" }} />
            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <Box sx={{ marginBottom: "15px" }}>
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
                <Typography sx={{ fontWeight: "bold", marginBottom: "5px", marginTop: "24px" }}>
                  {locales[language].ASSIGN_PERMISSIONS}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "400",
                    fontSize: "12px",
                    color: "rgba(68, 69, 93, 0.4)"
                  }}
                >
                  {locales[language].TO_CREATE_ATLEAST_ONE_PERMISSION}
                </Typography>
              </Box>
              {selRoles !== undefined && selRoles?.length === 0 ? (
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
                // setSelectedData={handleSelectPermission}
                setSelectedData={handleSelectPermission}
              />
            </DialogContent>
            <DialogActions sx={{ display: "flex", justifyContent: "center" }}>
              <Button
                autoFocus
                onClick={closeDialog}
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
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
                  color: (theme) => theme.palette.button.contrastText
                }}
              >
                {locales[language].ADD_NEW_ROLE}
              </Button>
            </DialogActions>
          </form>
        </Paper>
      </Dialog>
    </div>
  );
}
