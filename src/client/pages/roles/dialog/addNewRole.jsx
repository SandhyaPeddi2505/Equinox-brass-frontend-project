import * as React from "react";
import { Button, Dialog, DialogActions, DialogContent, Typography, Box, DialogTitle } from "@mui/material";
import { useForm } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { createUserRolesData, getUserRolesData } from "@redux/slices/userRoleData";
import { showSnackBar } from "@redux/slices/global";
import TextFieldInput from "@components/textField";
import SelectUnselectChips from "@components/selectUnselectChips";

import { locales } from "@translations";
export default function AddNewRoleDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const dispatch = useDispatch();
  const { open, closedialog } = props;
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      roleName: "",
      roleDescription: ""
    }
  });

  const onSubmit = (data) => {
    if (myData.length === 0) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].ATLEAST_ONE_PERMISSION,
          type: "error"
        })
      );
    } else {
      const rolesData = {
        ...data,
        accessIds: [...myData]
      };
      dispatch(createUserRolesData(rolesData))
        .unwrap()
        .then((resp) => {
          dispatch(
            showSnackBar({
              open: true,
              message: locales[language].ROLE.concat( " ", locales[language].CREATED, " ", locales[language].SUCCESSFULLY ),
              type: "success"
            })
          );
          dispatch(getUserRolesData());
          reset();
          closedialog();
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
    }
  };
  var myData = [];
  const handleSelectPermission1 = (obj) => {
    myData = obj;
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={open} aria-labelledby="responsive-dialog-title">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography component="span">{locales[language].ADD_NEW_ROLE}}</Typography>
          </DialogTitle>
          <hr></hr>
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
              />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: "bold", marginBottom: "5px", marginTop: "24px" }}>
              {locales[language].ASSIGN_PERMISSIONS}
              </Typography>
              <Typography variant="body2">{locales[language].TO_CREATE_ATLEAST_ONE_PERMISSION}</Typography>
            </Box>
            <SelectUnselectChips
              assignedText={locales[language].ASSIGN_PERMISSIONS}
              selectText={null}
              assignedData={[]}
              selectData={props.permissions}
              addForm={false}
              formChipsState={true}
              setSelectedData={handleSelectPermission1}
            />
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              autoFocus
              onClick={closedialog}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main
              }}
            >
              {locales[language].CANCEL}
            </Button>
            <Button
              type="submit"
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
      </Dialog>
    </div>
  );
}
