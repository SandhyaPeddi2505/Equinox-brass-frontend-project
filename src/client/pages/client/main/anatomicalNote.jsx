import React, { useState } from "react";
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
  TextareaAutosize,
  Grid,
  TextField
} from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import { useDispatch, useSelector } from "react-redux";
import { errorMessage } from "@config/app-config";
import rightProfile from "@assets/images/svg/rightProfile.svg";
import leftProfile from "@assets/images/svg/leftProfile.svg";
import centerProfile from "@assets/images/svg/centerProfile.svg";
import backProfile from "@assets/images/svg/backProfile.svg";
import ClientStyles from "../ClientStyleConstants";
import { locales } from "@translations";
export default function AddOtherDialog(props) {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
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
          message: errorMessage.anatomicalNotes,
          type: "error"
        })
      );
    }
  };

  const cancelAnatomicalNote = () => {
    if (props.openInReadMode) {
      props.setOpenInReadMode(false);
    }
    if (!props?.isAnatomicalNotEmpty) props.deleteAnatomicalNotes();
    props.onClose();
  };
  return (
    <>
      <Dialog fullWidth maxWidth="lg" open={props.open} aria-labelledby="responsive-dialog-title">
        <Paper variant="outlined">
          <form>
            <Box sx={{ backgroundColor: "#fff" }}>
              <Box sx={{ marginLeft: "10px", marginRight: "10px" }}>
                <Divider sx={{ ml: 2, mr: 2, mb: 1 }}></Divider>
              </Box>
              <DialogContent>
                <Grid container spacing={2} sx={{ paddingLeft: "47px" }}>
                  <Grid item lg={12} sx={ClientStyles().anatomicalHeader}>
                    {locales[language].ANATOMICAL_NOTES}
                  </Grid>
                  <Grid item lg={3}>
                    <Box sx={ClientStyles().anatomicalGridBox}>
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Top Right"
                          name="topRight"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.topRight || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Top Right:</Typography>
                          <Typography>{props?.anatomicalNotes?.topRight || "--"}</Typography>
                        </Box>
                      )}
                      <img src={rightProfile} style={ClientStyles().anatomicalImages} />
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Bottom Right"
                          name="bottomRight"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.bottomRight || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Bottom Right:</Typography>
                          <Typography>{props?.anatomicalNotes?.bottomRight || "--"}</Typography>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                  <Grid item lg={3}>
                    <Box sx={ClientStyles().anatomicalGridBox}>
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Top Front"
                          name="topFront"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.topFront || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Top Front:</Typography>
                          <Typography>{props?.anatomicalNotes?.topFront || "--"}</Typography>
                        </Box>
                      )}
                      <img src={centerProfile} style={ClientStyles().anatomicalImages} />
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Bottom Front"
                          name="bottomFront"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.bottomFront || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Bottom Front:</Typography>
                          <Typography>{props?.anatomicalNotes?.bottomFront || "--"}</Typography>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                  <Grid item lg={3}>
                    <Box sx={ClientStyles().anatomicalGridBox}>
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Top Left"
                          name="topLeft"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.topLeft || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Top Left:</Typography>
                          <Typography>{props?.anatomicalNotes?.topLeft || "--"}</Typography>
                        </Box>
                      )}
                      <img src={leftProfile} style={ClientStyles().anatomicalImages} />
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Bottom Left"
                          name="bottomLeft"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.bottomLeft || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Bottom Left:</Typography>
                          <Typography>{props?.anatomicalNotes?.bottomLeft || "--"}</Typography>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                  <Grid item lg={3}>
                    <Box sx={ClientStyles().anatomicalGridBox}>
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Top Back"
                          name="topBack"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.topBack || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Top Back:</Typography>
                          <Typography>{props?.anatomicalNotes?.topBack || "--"}</Typography>
                        </Box>
                      )}
                      <img src={backProfile} style={ClientStyles().anatomicalImages} />
                      {!props.openInReadMode ? (
                        <TextField
                          id="outlined-basic"
                          label="Bottom Back"
                          name="bottomBack"
                          variant="outlined"
                          onChange={onChange}
                          defaultValue={props?.anatomicalNotes?.bottomBack || ""}
                          sx={ClientStyles().anatomicalTextAreaWidth}
                          inputProps={{ style: { height: "34px" }, maxLength: 250 }}
                        />
                      ) : (
                        <Box sx={ClientStyles().viewAnatomicalTextBox}>
                          <Typography sx={ClientStyles().viewAnatomicalLabel}>Bottom Back:</Typography>
                          <Typography>{props?.anatomicalNotes?.bottomBack || "--"}</Typography>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                  <Grid item lg={12} textAlign={"end"} sx={{ paddingTop: "24px !important" }}>
                    <Button onClick={cancelAnatomicalNote} sx={ClientStyles().canceNotesButton}>
                      {locales[language].CANCEL}
                    </Button>
                    {!props.openInReadMode && (
                      <Button onClick={() => saveNotes()} sx={ClientStyles().addNotesButton}>
                        {props?.isAnatomicalNotEmpty ? "update" : locales[language].SAVE}
                      </Button>
                    )}
                  </Grid>
                </Grid>
              </DialogContent>
            </Box>
          </form>
        </Paper>
      </Dialog>
    </>
  );
}
