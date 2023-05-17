import * as React from "react";
import { Button, Dialog, Grid, DialogActions, DialogContent, TextField, Typography, Paper } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { CONSTANTS } from "@config/app-config";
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
      <Dialog fullWidth maxWidth="md" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            {type === CONSTANTS.EDIT && (
              <>
                <Button variant="contained" component="label">
                  {locales[language].SELECT_PROFILE_IMAGE}
                  <input type="file" onChange={uploadFile} hidden />
                </Button>
              </>
            )}
            {imageUrl && type === CONSTANTS.EDIT && <img src={imageUrl} alt="Uploaded Image" height="300" />}
            {type === CONSTANTS.DELETE && (
              <>
                <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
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
                </Button>
              </>
            )}
            <Typography>{locales[language].PROFILE_EDIT_NOTE}</Typography>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            {type === CONSTANTS.EDIT && (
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
            )}
          </DialogActions>
        </Paper>
      </Dialog>
    </div>
  );
}
