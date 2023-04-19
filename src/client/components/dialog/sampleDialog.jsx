import * as React from "react";
import { Button, Dialog, Grid, DialogActions, DialogContent, TextField, Typography, Paper } from "@mui/material";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
export default function SampleDialog(props) {
  const theme = useTheme();

  const handleDelete = () => {};

  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="md" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography variant="h6">Sample Dialog</Typography>
          </DialogTitle>
          <hr></hr>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              <Grid item lg={6}>
                <TextField id="outlined-basic" label="Sample TextField" variant="outlined" fullWidth sx={{ mb: 2 }} />
              </Grid>
              <Grid item lg={6}>
                <TextField id="outlined-basic" label="Sample TextField" variant="outlined" fullWidth sx={{ mb: 2 }} />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              autoFocus
              onClick={handleClose}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main,
                border: 1
              }}
            >
              Cancel
            </Button>
            <Button
              autoFocus
              sx={{
                bgcolor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.contrastText,
                "&:hover": {
                  bgcolor: (theme) => theme.palette.button.main
                }
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Paper>
      </Dialog>
    </div>
  );
}
