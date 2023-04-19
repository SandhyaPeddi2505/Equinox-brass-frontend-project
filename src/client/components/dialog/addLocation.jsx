import * as React from "react";
import {
  Button,
  Dialog,
  Grid,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
  InputLabel,
  MenuItem,
  FormControl,
  Select
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import DialogTitle from "@mui/material/DialogTitle";
import MUIRichTextEditor from "mui-rte";
export default function SampleDialog(props) {
  const handleClose = () => {};
  const save = (data) => {};

  const myTheme = createTheme({});
  return (
    <div>
      <Dialog fullWidth maxWidth="lg" open={props.open} onClose={handleClose} aria-labelledby="responsive-dialog-title">
        <DialogTitle
          id="responsive-dialog-title"
          sx={{
            backgroundColor: (theme) => theme.palette.primary.contrastText
          }}
        >
          <Typography variant="h6">Add Location</Typography>
        </DialogTitle>
        <hr></hr>
        <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <Grid container spacing={2} sx={{ marginBottom: "40px" }}>
            <Grid item lg={6}>
              <TextField id="outlined-basic" label="Name" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextField id="outlined-basic" label="Phone Number" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextField id="outlined-basic" label="Address Line 1" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextField id="outlined-basic" label="Address Line 2" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={3}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Age</InputLabel>
                <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Age">
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item lg={3}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Age</InputLabel>
                <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Age">
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item lg={3}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Age</InputLabel>
                <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Age">
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item lg={3}>
              <TextField id="outlined-basic" label="Location Code" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <TextField id="outlined-basic" label="Zip" variant="outlined" fullWidth sx={{ mb: 2 }} />
            </Grid>
            <Grid item lg={6}>
              <Button
                autoFocus
                sx={{
                  borderColor: (theme) => theme.palette.button.main,
                  color: (theme) => theme.palette.button.main,
                  border: 1
                }}
              >
                + Add Notes
              </Button>
            </Grid>
            <Grid item lg={12}>
              <ThemeProvider theme={myTheme}>
                <MUIRichTextEditor label="Type something here..." onSave={save} inlineToolbar={true} />
              </ThemeProvider>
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
            Save Location
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
