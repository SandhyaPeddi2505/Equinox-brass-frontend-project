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
import { showSnackBar } from "@redux/slices/global";
import { useDispatch } from "react-redux";

export default function AddOtherDialog(props) {
  const dispatch = useDispatch();
  const anatomicalNote = props.anatomicalNotes;
  const onChange = (e) => {
    anatomicalNote[e.target.name] = e.target.value;
  };
  const saveNotes = () => {
    const isNotEmpty = Object.values(anatomicalNote)?.some((item) => item !== "");
    if (isNotEmpty) {
      props.setAnatomicalNotes(anatomicalNote);
      props.onClose();
    } else {
      dispatch(
        showSnackBar({
          open: true,
          message: "Add at least one note to save.",
          type: "error"
        })
      );
    }
  };

  const cancelAnatomicalNote = () => {
    props.deleteAnatomicalNotes();
    props.onClose();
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
                  defaultValue={props?.anatomicalNotes?.topRight || ""}
                  onChange={onChange}
                  maxLength={300}
                />
                <TextareaAutosize
                  fullWidth
                  name="topFront"
                  minRows={3}
                  defaultValue={props?.anatomicalNotes?.topFront || ""}
                  onChange={onChange}
                  maxLength={300}
                />
              </Box>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "right" }}>
              <Button onClick={cancelAnatomicalNote}>{"Cancel"}</Button>
              <Button onClick={saveNotes}>{"Save"}</Button>
            </DialogActions>
          </Box>
        </form>
      </Paper>
    </Dialog>
  );
}
