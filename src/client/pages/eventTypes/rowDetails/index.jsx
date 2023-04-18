import * as React from "react";
import { Button, Container, Dialog, Grid, DialogActions, DialogContent, TextField, Typography } from "@mui/material";
import { closeSnackBar } from "@redux/slices/global";
import DialogTitle from "@mui/material/DialogTitle";
import { useForm, Controller } from "react-hook-form";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";
import { useDispatch, useSelector } from "react-redux";

import { fetchTypeDeteailsApiCall, editTypeDeteailsApiCall } from "@redux/slices/eventTypeSlice";

export default function RowDetailsDialog(props) {
  const { openRowDetails, rowhandleClose, rowData } = props;
  console.log("rowData", rowData?.row);

  return (
    <>
      <div>
        <Dialog
          fullWidth
          maxWidth="md"
          open={openRowDetails}
          onClose={rowhandleClose}
          aria-labelledby="responsive-dialog-title"
        >
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography variant="h6">Row Details</Typography>
          </DialogTitle>
          <hr></hr>
          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Container>
              <Grid sx={{ pl: 2, pt: 5 }} container spacing={4} mb={4}>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="first_name">Name</Typography>
                  <Typography variant="h6">{rowData?.row.name ? rowData?.row.name : "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="middle_name">Description</Typography>
                  <Typography variant="h6">{rowData?.row.description ? rowData?.row.description : "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="last_name">Dispay Name</Typography>
                  <Typography variant="h6">{rowData?.row.displayName ? rowData?.row.displayName : "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="gender">Duration</Typography>
                  <Typography variant="h6">{rowData?.row.duration  ? rowData?.row.duration  : "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="dob">Base Price</Typography>
                  <Typography variant="h6">{rowData?.row.basePrice  ? rowData?.row.basePrice  : "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="country_code">Min Client</Typography>
                  <Typography variant="h6">{rowData?.row.minClient ? rowData?.row.minClient : "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="services">status</Typography>
                  <Typography variant="h6">{rowData?.row.status? rowData?.row.status: "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="services">event Service Type</Typography>
                  <Typography variant="h6">{rowData?.row.eventServiceType? rowData?.row.eventServiceType: "--"}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3}>
                  <Typography name="address">prep Time</Typography>
                  <Typography variant="h6">{rowData?.row.prepTime? rowData?.row.prepTime: "--"}</Typography>
                </Grid>
              </Grid>
            </Container>
          </DialogContent>
          <DialogActions sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              autoFocus
              onClick={rowhandleClose}
              sx={{
                borderColor: (theme) => theme.palette.button.main,
                color: (theme) => theme.palette.button.main
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </>
  );
}
