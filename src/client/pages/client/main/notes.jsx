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
import moment from "moment";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";

const AddNotes = lazy(() => import("../dialog/addNotes"));

const Notes = (props) => {
  const { clientID, sharingOptions, noteTypes, notesList } = props;
  const [allNotes, setAllNotes] = useState(notesList);
  const [filteredList, setFilteredList] = useState(notesList[0]);
  const [selectedList, setSelectedList] = useState(notesList[0]);
  const [editClick, setEditClick] = useState(false);

  console.log('popup option', sharingOptions);
  console.log('add note type', noteTypes);
  console.log('all notes', allNotes);
  console.log('filteredList', filteredList);
  const onEditorChange = () => { };
  const save = (data) => { };
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const myTheme = createTheme({});
  const handleDialogOpen = () => {
    setIsNoteOpen(!isNoteOpen);
  };

  const handleSelectedItem =(data)=>{
    setSelectedList(data)
  }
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
          <MenuItem sx={ClientStyles().filterListBg}>
            <Box sx={ClientStyles().notesBorder}>All Notes</Box>
          </MenuItem>
          <MenuItem sx={ClientStyles().filterListBg}>
            <Box sx={ClientStyles().notesBorder}>SOAP Notes</Box>
          </MenuItem>
          <MenuItem sx={ClientStyles().filterListBg}>
            <Box sx={ClientStyles().notesBorder}>General Notes</Box>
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
          <MenuItem sx={ClientStyles().filterListBg}>
            <Box sx={ClientStyles().notesBorder}>SOAP Notes</Box>
          </MenuItem>
          <MenuItem sx={ClientStyles().filterListBg}>
            <Box sx={ClientStyles().notesBorder}>General Notes</Box>
          </MenuItem>
        </Menu>
      </Box>
      <Grid container spacing={2} sx={{ marginTop: "12px" }}>
        <Grid item lg={4}>
          {/* Side List of Notes */}
          <Paper variant="outlined" sx={ClientStyles().notesPaper}>
            {allNotes.map((data) => (
              // <List sx={ClientStyles().roleListNewNote}>
              <List sx={String(data.id) === String(selectedList.id) ? ClientStyles().roleListNewNote : ClientStyles().rolesList}>
                <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                  <ListItemButton onClick={()=>handleSelectedItem(data)} sx={ClientStyles().listButtonStyle}>
                    <Box>
                    
                    <Typography  sx={ClientStyles().notesListTitle} dangerouslySetInnerHTML={{ __html: data.note .replace(/<\/?[^>]+(>|$)/g, "") }} />
                      {/* <Typography sx={ClientStyles().notesListTitle}>{data.note}</Typography> */}
                      <Typography sx={ClientStyles().notesTimeDate}>{moment(data.createdOn).format(DATE_CONFIG.DATE_FORMAT)} I {moment(data.createdOn).format(TIME_FORMAT.TIME)} </Typography>
                    </Box>
                    {
                      data.type == '1' ?
                        <Chip label="SOAP" size="small" sx={ClientStyles().blueChip}></Chip>
                        :
                        <Chip label="GENERAL" size="small" sx={ClientStyles().profileChipNonMember}></Chip>
                    }
                  </ListItemButton>
                </ListItem>
              </List>
            ))}
          </Paper>
        </Grid>
        {/* Text Editor */}
        <Grid item lg={8}>

          {
            editClick? 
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
            </JEditor>: 
            <Paper variant="outlined" sx={ClientStyles().notesPaperDetails}>
               <Typography dangerouslySetInnerHTML={{ __html: selectedList.note }} />
               <Typography  >
                {selectedList.description}
               </Typography>
              
           </Paper>
          }
        
        </Grid>
      </Grid>
      <AddNotes isOpen={isNoteOpen} onClose={handleDialogOpen} />
    </>
  );
};

export default Notes;
