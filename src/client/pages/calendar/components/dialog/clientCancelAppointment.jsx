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
import rightArrowBlue from "@assets/images/svg/right-arrow-blue.svg";
import CloseIcon from "@mui/icons-material/Close";
import { locales } from "@translations";
import { useNavigate } from "react-router-dom";
import DialogStyles from "@pages/calendar/components/dialog/dialogStyleConstants";
import successDialogIcon from "@assets/images/svg/success-tick-icon.svg";
import { getYearMonthDateFormat } from "@utils/date";
import { appointment as APPOINTMENT_PATH } from "@routes/routePaths";
import { getCachedUser } from "@config/msal-auth";
import { isUndefined } from "lodash";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";
export default function ClientCancelAppointment(props) {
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

  const handleSelectPermission = (dt) => {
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
        sx={{ width: "660px", margin: "auto" }}
      >
        <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogTitle
              id="responsive-dialog-title"
              sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}
            >
              <Box sx={{ display: "flex", justifyContent: "center", marginLeft: "4px", marginRight: "1px" }}>
                <Typography sx={{ color: "#232429", fontSize: "18px", fontWeight: "600" }}>
                  Client Canceled Appointments
                </Typography>
                <CloseIcon
                  onClick={closeDialog}
                  sx={{ color: (theme) => theme.palette.secondary.main, right: "22px", position: "absolute" }}
                ></CloseIcon>
              </Box>
              <Box sx={{ textAlign: "center" }}>
                <Typography sx={{ color: "#84858F", fontSize: "14px", fontWeight: "400" }}>10 Apr 2023</Typography>
              </Box>
            </DialogTitle>

            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <Box sx={{ marginBottom: "24px" }}>
                <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "600" }}>Hannah Busing</Typography>
                <Typography sx={{ color: "#737485", fontSize: "10px", fontWeight: "400", marginBottom: "14px" }}>
                  Member
                </Typography>
                <Typography sx={{ color: "#44455D", fontSize: "12px", fontWeight: "400" }}>
                  Prenatal Bodywork 50 min
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={{ color: "#44455D", fontSize: "12px", fontWeight: "400" }}>
                    8:00 AM - 9:30 AM | 90 min.
                  </Typography>
                  <Button
                    sx={{
                      textTransform: "Capitalize",
                      padding: "0",
                      lineHeight: "0",
                      color: "#8C71DF",
                      fontSize: "12px",
                      fontWeight: "400"
                    }}
                  >
                    View Details
                    <img src={rightArrowBlue} style={{ marginLeft: "8px" }} />
                  </Button>
                </Box>
              </Box>
              <Box>
                <Divider />
              </Box>
              <Box sx={{ marginTop: "24px" }}>
                <Typography sx={{ color: "#232429", fontSize: "12px", fontWeight: "600" }}>Hannah Busing</Typography>
                <Typography sx={{ color: "#737485", fontSize: "10px", fontWeight: "400", marginBottom: "14px" }}>
                  Member
                </Typography>
                <Typography sx={{ color: "#44455D", fontSize: "12px", fontWeight: "400" }}>
                  Prenatal Bodywork 50 min
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={{ color: "#44455D", fontSize: "12px", fontWeight: "400" }}>
                    8:00 AM - 9:30 AM | 90 min.
                  </Typography>
                  <Button
                    sx={{
                      textTransform: "Capitalize",
                      padding: "0",
                      lineHeight: "0",
                      color: "#8C71DF",
                      fontSize: "12px",
                      fontWeight: "400"
                    }}
                  >
                    View Details
                    <img src={rightArrowBlue} style={{ marginLeft: "8px" }} />
                  </Button>
                </Box>
              </Box>
            </DialogContent>
            <DialogActions sx={{ display: "flex", justifyContent: "center" }}>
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
                  pr: 3,
                  "&:hover": {
                    bgcolor: (theme) => theme.palette.button.main
                  },
                  textTransform: "capitalize"
                }}
              >
                Okay
              </Button>
            </DialogActions>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}
