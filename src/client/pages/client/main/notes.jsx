import {
  Box,
  Button,
  Grid,
  List,
  ListItem,
  ListItemButton,
  Paper,
  Typography,
  Chip,
  Menu,
  MenuItem
} from "@mui/material";
import React, { lazy, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import ClientStyles from "../ClientStyleConstants";
import { KeyboardArrowDown, Search, Tune } from "@mui/icons-material";
import JEditor from "@components/RichEditor/JEditor";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const AddNotes = lazy(() => import("../dialog/addNotes"));

const Notes = () => {
  const onEditorChange = () => {};
  const save = (data) => {};
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const myTheme = createTheme({});
  const handleDialogOpen = () => {
    setIsNoteOpen(!isNoteOpen);
  };
  return (
    <>
      <Box sx={ClientStyles().noteButtonSection}>
        <Button
          id="filter-button"
          size="medium"
          aria-controls=""
          aria-haspopup="true"
          aria-expanded=""
          sx={ClientStyles().filterButton}
        >
          <Tune sx={{ color: (theme) => theme.palette.button.main }} /> Filter
          <KeyboardArrowDownIcon sx={ClientStyles().KeyboardArrowDown} />
        </Button>

        <Menu
          id="basic-menu"
          MenuListProps={{
            "aria-labelledby": "filter-button"
          }}
        >
          <MenuItem
            sx={{
              backgroundColor: (theme) => theme.palette.button.backgroundFilterList
            }}
          >
            <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>All Notes</Box>
          </MenuItem>
          <MenuItem
            sx={{
              backgroundColor: (theme) => theme.palette.button.backgroundFilterList
            }}
          >
            <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>SOAP Notes</Box>
          </MenuItem>
          <MenuItem
            sx={{
              backgroundColor: (theme) => theme.palette.button.backgroundFilterList
            }}
          >
            <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>General Notes</Box>
          </MenuItem>
        </Menu>

        <Button
          id="add-notes-button"
          autoFocus
          sx={CommonStyleConstants().saveChangesButton}
          onClick={() => handleDialogOpen()}
        >
          + Add Notes
        </Button>
        <Menu
          id="add-notes-menu"
          MenuListProps={{
            "aria-labelledby": "add-notes-button"
          }}
        >
          <MenuItem
            sx={{
              backgroundColor: (theme) => theme.palette.button.backgroundFilterList
            }}
          >
            <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>SOAP Notes</Box>
          </MenuItem>
          <MenuItem
            sx={{
              backgroundColor: (theme) => theme.palette.button.backgroundFilterList
            }}
          >
            <Box sx={{ borderBottom: "1px solid #EDEDED", width: "100%" }}>General Notes</Box>
          </MenuItem>
        </Menu>
      </Box>
      <Grid container spacing={2} sx={{ marginTop: "12px" }}>
        <Grid item lg={4}>
          <Paper variant="outlined" sx={ClientStyles().notesPaper}>
            <List sx={ClientStyles().roleListNewNote}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ClientStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ClientStyles().notesListTitle}>New Note</Typography>
                    <Typography sx={ClientStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                  <Chip label="SOAP" size="small" sx={ClientStyles().blueChip}></Chip>
                </ListItemButton>
              </ListItem>
            </List>
            <List sx={ClientStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ClientStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ClientStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ClientStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                  <Chip label="SOAP" size="small" sx={ClientStyles().blueChip}></Chip>
                </ListItemButton>
              </ListItem>
            </List>
            <List sx={ClientStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ClientStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ClientStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ClientStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                  <Chip label="SOAP" size="small" sx={ClientStyles().profileChipNonMember}></Chip>
                </ListItemButton>
              </ListItem>
            </List>
            <List sx={ClientStyles().rolesList}>
              <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                <ListItemButton sx={ClientStyles().listButtonStyle}>
                  <Box>
                    <Typography sx={ClientStyles().notesListTitle}>Recent Surgeries</Typography>
                    <Typography sx={ClientStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Grid>
        <Grid item lg={8}>
          {/* <Paper variant="outlined" sx={ClientStyles().notesPaperDetails}> */}
          <JEditor value={""} onChange={() => onEditorChange} sx={{ height: "100vh" }}>
            <Box sx={ClientStyles().notesView}>
              <Typography sx={ClientStyles().notesListTitle}>Medical Notes</Typography>
              <Typography sx={ClientStyles().notesTimeDate}>05/04/2023 I 11:00 AM </Typography>
            </Box>
            <Box sx={ClientStyles().notesData}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
              minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
              irure dolor in reprehenderit in voluptate
            </Box>
          </JEditor>
          {/* </Paper> */}
        </Grid>
      </Grid>
      <AddNotes isOpen={isNoteOpen} onClose={handleDialogOpen} />
    </>
  );
};

export default Notes;
