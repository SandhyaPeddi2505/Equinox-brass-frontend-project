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
  const [dialogOpen, setDialogOpen] = React.useState(true);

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
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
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
                  disableElevation
                  sx={{
                    color: (theme) => theme.palette.button.main,
                    bgcolor: "#fff",
                    border: 1,
                    padding: "8px 28px",
                    borderColor: (theme) => theme.palette.button.main,
                    textTransform: "capitalize",
                    marginBottom: "12px"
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
                <img src={exclaimationIcon} height="70" style={{ marginTop: "20px", marginBottom: "20px" }} />

                <Typography>{locales[language].PROFILE_DELETE_CONFIRMATION}</Typography>

                <Button
                  onClick={() => setDialogOpen(false)}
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
      </Dialog>
    </div>
  );
}
