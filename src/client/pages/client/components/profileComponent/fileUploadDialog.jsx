import * as React from "react";
import {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Paper,
  DialogContentText,
  Box
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { CONSTANTS } from "@config/app-config";
import exclaimationIcon from "@assets/images/svg/exclaimation-icon.svg";
import successDialogIcon from "@assets/images/svg/suceess-dialog.svg";
import CommonStyleConstants from "../../../../components/CommonStyleConstants";
export default function SampleDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const [imageUrl, setImageUrl] = React.useState(null);
  const { language } = globalReducer;
  const theme = useTheme();
  const { setProfileImage, setEditProfileImage, setDeleteProfileImage, type } = props;
  const handleDelete = () => {};

  const handleClose = () => {
    setEditProfileImage();
  };
  const uploadFile = (event) => {
    const files = event.target.files;
    const file = event.target.files[0];
    setProfileImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const deleteImage = () => {
    setProfileImage(null);
    setDeleteProfileImage();
  };

  return (
    <div>
      <Dialog
        maxWidth="sm"
        open={props.open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        fullWidth
        sx={{ padding: "20px" }}
      >
        {/* <Paper variant="outlined" sx={{ margin: "24px" }}> */}
        <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
            {type === CONSTANTS.EDIT && (
              <>
                <Button
                  variant="contained"
                  component="label"
                  sx={{
                    padding: "8px 28px",
                    textTransform: "capitalize",
                    marginBottom: "15px",
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].SELECT_PROFILE_IMAGE}
                  <input type="file" onChange={uploadFile} hidden />
                </Button>
                <Box>
                  <img src={successDialogIcon} height="150" />
                </Box>
                <Typography>{locales[language].PROFILE_EDIT_NOTE}</Typography>
                {type === CONSTANTS.EDIT && (
                  <Button
                    autoFocus
                    onClick={handleClose}
                    sx={{
                      padding: "8px 28px",
                      textTransform: "capitalize",
                      marginTop: "15px",
                      bgcolor: (theme) => theme.palette.button.main,
                      color: (theme) => theme.palette.button.contrastText,
                      "&:hover": {
                        bgcolor: (theme) => theme.palette.button.main
                      }
                    }}
                  >
                    {locales[language].DONE}
                  </Button>
                )}
              </>
            )}
            {imageUrl && type === CONSTANTS.EDIT && <img src={imageUrl} alt="Uploaded Image" height="300" />}
            {type === CONSTANTS.DELETE && (
              <>
                {/* <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
                  <Typography>{locales[language].PROFILE_DELETE_CONFIRMATION}</Typography>
                </Grid>
                <Button
                  autoFocus
                  onClick={deleteImage}
                  sx={{
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].YES}
                </Button> */}
                {/* <Dialog maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
                  <DialogContent>
                    <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}> */}
                <img src={exclaimationIcon} height="70" style={{ marginTop: "20px", marginBottom: "20px" }} />
                {/* <Typography
                        variant="h6"
                        sx={{ marginBottom: "16px", fontWeight: "500", marginTop: " 20px", color: "#242424" }}
                      >
                        {locales[language].ARE_YOU_SURE}
                      </Typography> */}
                <Typography>{locales[language].PROFILE_DELETE_CONFIRMATION}</Typography>
                {/* <Typography variant="subtitle1" sx={{ marginBottom: "42px" }}>
                        {locales[language].DELETE_PREF_LOC}
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: "bold", display: "inline-block", marginLeft: "5px" }}
                        >
                          {confirmDeleteData?.locationName}
                        </Typography>
                      </Typography> */}

                <Button
                  // onClick={() => setConfirmDeleteData(null)}
                  sx={{
                    padding: "8px 28px",
                    textTransform: "capitalize",
                    marginTop: "40px",
                    border: "1px solid",
                    marginRight: "20px",
                    width: "150px",
                    borderColor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.main,
                    "&:hover": {
                      borderColor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].NO}
                </Button>
                <Button
                  autoFocus
                  onClick={deleteImage}
                  sx={{
                    padding: "8px 28px",
                    textTransform: "capitalize",
                    marginTop: "40px",
                    width: "150px",
                    bgcolor: (theme) => theme.palette.button.main,
                    color: (theme) => theme.palette.button.contrastText,
                    "&:hover": {
                      bgcolor: (theme) => theme.palette.button.main
                    }
                  }}
                >
                  {locales[language].YES}
                </Button>
              </>
            )}
          </DialogContentText>
        </DialogContent>
        {/* <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}> */}
        {/* {type === CONSTANTS.EDIT && (
            <Button
              autoFocus
              onClick={handleClose}
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
            >
              {locales[language].DONE}
            </Button>
          )} */}
        {/* </DialogActions> */}
        {/* </Paper> */}
      </Dialog>
    </div>
  );
}
