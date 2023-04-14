import * as React from "react";
import Select, {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  List,
  ListItem,
  ListItemButton
} from "@mui/material";

import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import addNewUserImg from "@assets/images/add-new-user-sidenav-img.png";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
export default function AddNewUserDialog(props) {
  const theme = useTheme();

  const handleDelete = () => {};

  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <Grid container spacing={2}>
          <Grid item lg={3}>
            <List>
              <ListItem>
                <ListItemButton disablePadding sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  <img src={addNewUserImg} alt="dashboard-icon" height="154" />
                </ListItemButton>
              </ListItem>
            </List>
            <List>
              <ListItem sx={{ color: (theme) => theme.palette.header.contrastText }}>
                <ListItemButton disablePadding sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  Assign Location & Roles
                </ListItemButton>
              </ListItem>
            </List>
          </Grid>
          <Grid item lg={9}>
            <DialogTitle
              id="responsive-dialog-title"
              sx={{
                backgroundColor: (theme) => theme.palette.primary.contrastText
              }}
            >
              <Typography variant="h6">Create new User</Typography>
            </DialogTitle>
            <hr></hr>
            <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
              <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
                <Grid item lg={6}>
                  <TextField id="outlined-basic" label="First Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                </Grid>
                <Grid item lg={6}>
                  <TextField id="outlined-basic" label="Middle Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                </Grid>
                <Grid item lg={6}>
                  <TextField id="outlined-basic" label="Last Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
                </Grid>
                <Grid item lg={6}>
                  <TextField id="outlined-basic" label="Email" variant="outlined" fullWidth sx={{ mb: 2 }} />
                </Grid>
                <Grid item lg={6}>
                  <TextField id="outlined-basic" label="Email" variant="outlined" fullWidth sx={{ mb: 2 }} />
                </Grid>
                <Grid item lg={6}>
                  <DatePicker label="Date of Birth" fullWidth />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
              <Button
                autoFocus
                onClick={handleClose}
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main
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
                Proceed
              </Button>
            </DialogActions>
          </Grid>
        </Grid>
      </Dialog>
    </div>
  );
}
