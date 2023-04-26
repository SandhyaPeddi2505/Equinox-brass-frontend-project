import * as React from "react";
import Select, {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  Paper
} from "@mui/material";
import DialogTitle from "@mui/material/DialogTitle";
export default function AddNewServiceDialog(props) {
  const { isOpen } = props;

  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={isOpen} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <Grid container spacing={2}>
            <Grid item lg={3}></Grid>
            <Grid item lg={9}>
              <DialogTitle
                id="responsive-dialog-title"
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Typography variant="h6">Create Service</Typography>
              </DialogTitle>
              <hr></hr>
              <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
                <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
                  <Grid item lg={12}>
                    <TextField id="outlined-basic" label="Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={12}>
                    <TextField id="outlined-basic" label="Description" variant="outlined" fullWidth sx={{ mb: 2 }} />
                  </Grid>
                  <Grid item lg={6}>
                    {/* Color Picker */}
                  </Grid>
                  <Grid item lg={6}>
                    {/* File Uploader */}
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions sx={{ display: "flex", justifyContent: "right" }}>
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
                    color: (theme) => theme.palette.button.contrastText
                  }}
                >
                  Save
                </Button>
              </DialogActions>
            </Grid>
          </Grid>
        </Paper>
      </Dialog>
    </div>
  );
}
