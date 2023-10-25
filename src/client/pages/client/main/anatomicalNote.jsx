import React, { lazy } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Typography,
  TextareaAutosize
} from "@mui/material";

export default function AddOtherDialog(props) {
  const anatomicalNote = props.anatomicalNotes;
  const onChange = (e) => {
    console.log(e.target.value, e.target.name);
    anatomicalNote[e.target.name] = e.target.value;
  };
  const saveNotes = () => {
    props.setAnatomicalNotes(anatomicalNote);
  };
  return (
    <Dialog fullWidth maxWidth="sm" open={props.open} aria-labelledby="responsive-dialog-title">
      <Paper variant="outlined">
        <form>
          <Box>
            <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
              <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
            </Box>
            <DialogContent>
              <Box>
                <TextareaAutosize
                  fullWidth
                  name="topRight"
                  minRows={3}
                  defaultValue={""}
                  onChange={onChange}
                  maxLength={300}
                />
                <TextareaAutosize
                  fullWidth
                  name="topFront"
                  minRows={3}
                  defaultValue={""}
                  onChange={onChange}
                  maxLength={300}
                />
              </Box>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "right" }}>
              <Button>{"Cancel"}</Button>
              <Button onClick={saveNotes}>{"Save"}</Button>
            </DialogActions>
          </Box>
        </form>
      </Paper>
    </Dialog>
  );
}
