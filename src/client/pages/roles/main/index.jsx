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
  IconButton,
  Button
} from "@mui/material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
// import { getUserRoles, deleteUserRole } from "@redux/slices/userRole";
import { getUserRolesData,deleteUserRole} from "@redux/slices/userRoleData";
import { getUserPermissions } from "@redux/slices/userPermissions";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/Search";
import AddNewRoleDialog from "@pages/roles/dialog/addNewRole";
import { showSnackBar } from "@redux/slices/global";
import { set } from "lodash";

const Roles = () => {
  const dispatch = useDispatch();
  const allRoles = useSelector((state) => state.userRole.data);
  const rolesData = useSelector((state) => state.userRoleData.data);
  const userPermissions = useSelector((state) => state.userPermissions.data);
  const [open,setOpen] = useState(false);
  const [selectRole,setRole] = useState();
  const count = rolesData?.length;
  console.log(rolesData,"???????????????????");

  useEffect(() => {
    return () => {
      // dispatch(getUserRoles());
      dispatch(getUserPermissions());
      dispatch(getUserRolesData());
      setRole(rolesData[0])
    };
  }, []);


  const [value, setValue] = useState("");
  const searchValue = (event) => {
    setValue(event.target.value);
    const val = event.target.value;
    if (val.length > 1) {
      dispatch(getUserRolesData(event.target.value));
    } else {
      dispatch(getUserRolesData());
    }
  };

 

  const getRole = (e) => {
      rolesData.map((item,index)=>{
        if(e.target.outerText === item.roleName){
            setRole(item)
        }
      })
    // dispatch(getUserRolesData(e.target.outerText));
  };
  console.log(selectRole,"^^^^^^^^^^^^^^^^^");

  const handleDelete = (id) => {
    console.log(id,"fromdelete");
    dispatch(deleteUserRole(id))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: "Role Delete Successfully!",
            type: "success"
          })
        );
        dispatch(getUserRolesData());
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
      });
    console.log(id, "handle delete");
  };

  const openDialog = () => {
      setOpen(true);
  }
  const closeDialog = () => {
    setOpen(false);
  }

  return (
    <>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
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
                  {count} Roles
                </Link>
              </Box>
              <TextField
                label="Search"
                onChange={searchValue}
                value={value}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <AttachMoneyIcon />
                    </InputAdornment>
                  )
                }}
                fullWidth
                id="free-solo-2-demo"
                sx={{
                  marginLeft: "15px",
                  maxWidth: { lg: "314px", md: "50px", sm: "50px" },
                  marginRight: "auto",
                  marginTop: "12px"
                }}
              />
            </List>
            {rolesData.length == 0?<h6>no data</h6>:rolesData.length &&
              rolesData?.map((role, index) => {
                return (
                  <List
                    key={index}
                    sx={{
                      display: "flex",
                      justifyContent: "space-around"
                    }}
                  >
                    <ListItem
                      sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", paddingLeft: "0", paddingRight: "0" }}
                    >
                      <ListItemButton onClick={getRole} disablePadding>
                        {role.roleName}
                      </ListItemButton>
                    </ListItem>
                    <ListItem sx={{ borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)", justifyContent: "end" }}>
                      <IconButton onClick={() => handleDelete(role.id)}>
                        <DeleteOutlinedIcon></DeleteOutlinedIcon>
                      </IconButton>
                    </ListItem>
                  </List>
                );
              })}
          </Paper>
        </Grid>
        <Grid item lg={8}>
        <Button variant="outlined" onClick={openDialog}>Primary</Button>
          <Paper
            variant="outlined"
            sx={{ padding: "24px", height: "100%", backgroundColor: (theme) => theme.palette.primary.contrastText }}
          >
            <Box sx={{ marginBottom: "48px" }}>
              <Typography sx={{ fontWeight: "bold" }}>{selectRole?.roleName}</Typography>
              <Typography>{selectRole?.roleDescription}</Typography>
            </Box>
            <Box>
              <Typography sx={{ fontWeight: "bold", marginBottom: "12px" }}>Assigned Permissions</Typography>
            </Box>
            <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
              {selectRole?.accessIds?.map((item, index) => {
                return (
                  <Grid item lg={3}  key={index}>
                    <Chip label={item?.title} onDelete={handleDelete} />
                  </Grid>
                );
              })}
            </Grid>
            <Box sx={{}}>
              <Typography sx={{ fontWeight: "bold", marginBottom: "12px" }}>Select Permissions</Typography>
            </Box>
            <Grid container spacing={2}>
              {userPermissions?.map((item, index) => {
                return (
                  <Grid item lg={3} key={index}>
                    <Chip label={item.title} />
                  </Grid>
                );
              })}
            </Grid>
          </Paper>
        </Grid>
      </Grid>
      <AddNewRoleDialog permissions={userPermissions} open={open} closedialog={closeDialog}/>
    </>
  );
};

export default Roles;
