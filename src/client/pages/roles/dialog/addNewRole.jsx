import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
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
import TextFieldInput from "@components/textField";
import SelectUnselectChips from "@components/selectUnselectChips";
import CloseIcon from "@mui/icons-material/Close";
import { isUndefined } from "lodash";
import { showSnackBar } from "@redux/slices/global";
import { createUserRolesData, getUserRolesData } from "@redux/slices/userRoleData";
import { errorMessage, REGEX } from "@config/app-config";
import { locales } from "@translations";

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
              {!isUndefined(selectedRoles) && selectedRoles?.length === 0 ? (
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
    </>
  );
}
