import { Box, Button, Grid, List, ListItem, ListItemButton, Paper, Typography } from "@mui/material";
import React, { lazy, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import JEditor from "@components/RichEditor/JEditor";
import ServiceStyles from "../ClientStyleConstants";

const AddNotes = lazy(() => import("../dialog/addNotes"));

const Notes = () => {
  const onEditorChange = () =>{
    
  }
  const save = (data) => {};
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const myTheme = createTheme({});
  const handleDialogOpen = () => {
    setIsNoteOpen(!isNoteOpen);
  };
  return (
    <>
      <Box sx={ServiceStyles().noteButtonSection}>
        <Button autoFocus sx={ServiceStyles().noteButton} onClick={() => handleDialogOpen()}>
          + Add Notes
        </Button>
      </Box>
      <Grid container spacing={2}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={ServiceStyles().notesPaper}>
            <List sx={ServiceStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ServiceStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ServiceStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ServiceStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            </List>
            <List sx={ServiceStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ServiceStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ServiceStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ServiceStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            </List>
            <List sx={ServiceStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ServiceStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ServiceStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ServiceStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            </List>
            <List sx={ServiceStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ServiceStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ServiceStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ServiceStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Grid>
        <Grid item lg={8}>
          <Paper variant="outlined" sx={ServiceStyles().notesPaper}>
            <Box sx={ServiceStyles().notesView}>
              <Typography sx={ServiceStyles().notesListTitle}>Medical Notes</Typography>
              <Typography sx={ServiceStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
            </Box>
            <Box sx={ServiceStyles().notesData}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
              irure dolor in reprehenderit in voluptate
            </Box>
              <JEditor value={""} onChange={() => onEditorChange} />
          </Paper>
        </Grid>
      </Grid>
      <AddNotes isOpen={isNoteOpen} onClose={handleDialogOpen} />
    </>
  );
};

export default Notes;
