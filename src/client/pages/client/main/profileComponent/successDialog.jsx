import * as React from "react";
import { Button, Dialog, Grid, DialogActions, DialogContent, TextField, Typography, Paper } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { locales } from "@translations";
import { useSelector } from "react-redux";
export default function SampleDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const theme = useTheme();
  const { setShowModal, showModal, setEditOpen } = props;
  const handleDelete = () => {};

  const handleClose = () => {
    setShowModal(!showModal);
    setEditOpen()
  };

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              <Typography>{locales[language].DONE}</Typography>
            </Grid>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              <Typography>{locales[language].PROFILE_UPDATION}</Typography>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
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
          </DialogActions>
        </Paper>
      </Dialog>
    </div>
  );
}
