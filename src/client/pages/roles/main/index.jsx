import React from "react";
import {
  Grid,
  Typography,
  Autocomplete,
  TextField,
  Paper,
  Box,
  Link,
  List,
  ListItem,
  ListItemButton,
  Chip,
  IconButton
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/Edit";

const roles = () => {
  const handleDelete = () => {};

  const handleClose = () => {};
  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper
            variant="outlined"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText,
              height: "100%",
              maxHeight: "500px",
              overflowY: "auto"
            }}
          >
            <List>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                  paddingBottom: "12px"
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: (theme) => theme.palette.header.contrastText,

                    fontWeight: "bold",
                    paddingLeft: "24px"
                  }}
                >
                  Roles
                </Typography>
                <Link variant="body1" href="#" sx={{ color: (theme) => theme.palette.button.main, marginRight: "8px" }}>
                  4 Roles
                </Link>
              </Box>
              <Autocomplete
                freeSolo
                id="free-solo-2-demo"
                sx={{
                  marginLeft: "auto",
                  maxWidth: { lg: "314px", md: "50px", sm: "50px" },
                  marginRight: "auto",
                  marginTop: "12px"
                }}
                disableClearable
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Search Roles"
                    InputProps={{
                      ...params.InputProps,
                      type: "search"
                    }}
                  />
                )}
              />
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around"
              }}
            >
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton disablePadding>Book a visit role</ListItemButton>
              </ListItem>
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around"
              }}
            >
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton disablePadding>Book a visit role</ListItemButton>
              </ListItem>
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around"
              }}
            >
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton disablePadding>Book a visit role</ListItemButton>
              </ListItem>
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around"
              }}
            >
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton disablePadding>Book a visit role</ListItemButton>
              </ListItem>
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex"
              }}
            >
              <ListItem
                sx={{
                  borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
                  paddingLeft: "0",
                  paddingRight: "0"
                }}
              >
                <ListItemButton disablePadding>Class Description</ListItemButton>
              </ListItem>
              <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
              </ListItem>
            </List>
            <List
              sx={{
                display: "flex",
                justifyContent: "space-around"
              }}
            >
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }}>
                <ListItemButton disablePadding>Club admin</ListItemButton>
              </ListItem>
              <ListItem sx={{ justifyContent: "end" }}>
                <IconButton>
                  <DeleteOutlinedIcon></DeleteOutlinedIcon>
                </IconButton>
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
              maxHeight: "500px",
              overflowY: "auto",
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Box sx={{ marginBottom: "48px" }}>
              <Typography sx={{ fontWeight: "bold" }}>
                Admin
                <IconButton>
                  <EditIcon />
                </IconButton>
              </Typography>
              <Typography>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</Typography>
            </Box>
            <Box>
              <Typography sx={{ fontWeight: "bold", marginBottom: "12px" }}>Assigned Permissions</Typography>
            </Box>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              <Grid item lg={3}>
                <Chip label="Manage Booking" onDelete={handleDelete} />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Book a Visit" onDelete={handleDelete} />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Count Read" onDelete={handleDelete} />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission A" onDelete={handleDelete} />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission B" onDelete={handleDelete} />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission C" onDelete={handleDelete} />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Assign permission" />
              </Grid>
            </Grid>
            <Box sx={{}}>
              <Typography sx={{ fontWeight: "bold", marginBottom: "12px" }}>Select Permissions</Typography>
            </Box>
            <Grid container spacing={2}>
              <Grid item lg={3}>
                <Chip label="Permission A" />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission B" />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission C" />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission D" />
              </Grid>
              <Grid item lg={3}>
                <Chip label="Permission E" />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

export default roles;
