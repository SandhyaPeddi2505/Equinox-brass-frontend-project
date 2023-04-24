import * as React from "react";
import {
  Button,
  Dialog,
  Grid,
  List,
  ListItem,
  DialogActions,
  DialogContent,
  Paper,
  Typography,
  ListItemButton,
  Box,
  Chip
} from "@mui/material";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import dialogUserImg from "@assets/images/user-img.png";

export default function UserEditDialog(props) {
  const theme = useTheme();

  const handleDelete = () => {
    console.info("You clicked the delete icon.");
  };

  const handleClose = () => {};

  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <DialogTitle
          id="responsive-dialog-title"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: (theme) => theme.palette.primary.contrastText
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <img src={dialogUserImg} alt="logo-icon" style={{ width: "55px", marginRight: "12px" }} />
            <Typography variant="h6">
              Peter Hane <br />
              <Typography>
                User <span>ID 01 238</span>
              </Typography>
            </Typography>
          </Box>
          <Typography>Phone +1 716 553 1234</Typography>
          <Typography>Email alien12@xyz.com</Typography>
          <Typography>Address 765, Chill bay, Dallas</Typography>
        </DialogTitle>
        <hr></hr>
        <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Grid container spacing={2}>
            <Grid item lg={4}>
              <Paper
                variant="outlined"
                sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText, height: "100%" }}
              >
                <List>
                  <Typography
                    variant="h6"
                    sx={{
                      color: (theme) => theme.palette.header.contrastText,
                      borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                      fontWeight: "bold",
                      paddingLeft: "24px"
                    }}
                  >
                    Locations{" "}
                  </Typography>
                </List>
                <List sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  <ListItem>
                    <ListItemButton
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      sx={{
                        "&:hover": {
                          bgcolor: "transparent",
                          cursor: "pointer"
                        }
                      }}
                    >
                      Dallas Market Place
                    </ListItemButton>
                  </ListItem>
                </List>
                <List sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  <ListItem sx={{ color: (theme) => theme.palette.header.contrastText }}>
                    <ListItemButton
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      sx={{
                        "&:hover": {
                          bgcolor: "transparent",
                          cursor: "pointer"
                        }
                      }}
                    >
                      Yorkville
                    </ListItemButton>
                  </ListItem>
                </List>
                <List
                  sx={{
                    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                    bgcolor: (theme) => theme.palette.background.paper
                  }}
                >
                  <ListItem>
                    <ListItemButton
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      sx={{
                        "&:hover": {
                          bgcolor: "transparent",
                          cursor: "pointer"
                        }
                      }}
                    >
                      Lincoln Park
                    </ListItemButton>
                  </ListItem>
                </List>
                <List sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)" }}>
                  <ListItem>
                    <ListItemButton
                      disablePadding
                      disableRipple
                      disableFocusRipple
                      sx={{
                        "&:hover": {
                          bgcolor: "transparent",
                          cursor: "pointer"
                        }
                      }}
                    >
                      Darien
                    </ListItemButton>
                  </ListItem>
                </List>
                <List>
                  <ListItem>
                    <ListItemButton disablePadding>
                      <Button
                        type="submit"
                        sx={{
                          borderColor: (theme) => theme.palette.button.main,
                          borderRadius: "4px",
                          border: 1,
                          bgcolor: (theme) => theme.palette.button.contrastText,
                          color: (theme) => theme.palette.button.main,
                          borderWidth: "1px",
                          width: "100%"
                        }}
                      >
                        Add new location
                      </Button>
                    </ListItemButton>
                  </ListItem>
                </List>
              </Paper>
            </Grid>
            <Grid item lg={8}>
              <Paper
                variant="outlined"
                sx={{
                  padding: "24px",
                  height: "100%",
                  backgroundColor: (theme) => theme.palette.primary.contrastText
                }}
              >
                <Box sx={{ display: "flex", marginBottom: "12px" }}>
                  <Typography sx={{ paddingRight: "8px" }}>Location Name</Typography>
                  <Typography sx={{ fontWeight: "bold" }}>Dallas Market Place</Typography>
                </Box>
                <Box sx={{ display: "flex", marginBottom: "12px" }}>
                  <Typography sx={{ paddingRight: "8px" }}>Address</Typography>
                  <Typography>2100 N Stemmons Fwy, Dallas, TX 75207, United States</Typography>
                </Box>
                <Typography sx={{ marginBottom: "12px" }}>Assigned Roles</Typography>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Chip label="Admin" onDelete={handleDelete} />
                  <Chip label="Spa Manager" onDelete={handleDelete} />
                  <Chip label="Practitioner" onDelete={handleDelete} />
                  <Chip label="Assign Role" />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
