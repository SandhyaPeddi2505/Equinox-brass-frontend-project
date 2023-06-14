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
  MenuItem,
  TextField
} from "@mui/material";
import React, { lazy, useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CommonStyleConstants from "../../../components/CommonStyleConstants";
import ClientStyles from "../ClientStyleConstants";
import { KeyboardArrowDown, Search, Tune } from "@mui/icons-material";
import JEditor from "@components/RichEditor/JEditor";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import moment from "moment";
import { DATE_CONFIG, TIME_FORMAT, FilterAllTypes } from "@config/app-config";
import { getCachedUser } from "@config/msal-auth";
import { locales } from "@translations";
import { fetchSharingOptionsListing, fetchGetNoteType, fetchAllnotes, CreateNote, DeleteNote, UpdateNote } from "@redux/slices/notesSlice";	
import { closeSnackBar } from "@redux/slices/global";
const AddNotes = lazy(() => import("../dialog/addNotes"));
const DeleteSuccess = lazy(() => import("../dialog/deleteSuccess"));
import { useDispatch, useSelector } from "react-redux";
import _ from "lodash";
const DeleteNotes = lazy(() => import("../dialog/deleteNote"));
const Notes = (props) => {
  const createdBy = getCachedUser().username;
  const notesList = useSelector((state) => state.notesReducer.NotesListing.data.data);

  const { clientId, sharingOptions, noteTypes,  } = props;

  const [allNotes, setAllNotes] = useState(notesList);
  const [selectedList, setSelectedList] = useState(notesList?.[0]);//---------
  const [editClick, setEditClick] = useState(false);
  const [editDescreption, setEditDescreption] = useState(selectedList?.description);
  const [editNoteTitle, setEditNoteTitle] = useState(selectedList.note);
  const [optionDialog, setOptionDialog] = useState(false);
  const [deletePopupOpen, setDeletePopupOpen] = useState(false);
  const [deletePopupSuccessOpen, setDeletePopupSuccessOpen] = useState(false);
  const [anchor, setAnchor] = useState(false);
  const [deleteNoteTypeId, setDeleteNoteTypeId] = useState();
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;

  const FilterDropDownData = FilterAllTypes;

  useEffect(() => {
    dispatch(fetchSharingOptionsListing());
    dispatch(fetchGetNoteType());
    dispatch(fetchAllnotes(1));
  }, []);

  // console.log('popup option', sharingOptions);
  // console.log('add note type', noteTypes);
  // console.log('all notes', allNotes);
  // console.log('filteredList', filteredList);
  // console.log('FilterDropDownData', FilterDropDownData);

  const onEditorChange = (e) => {
    setEditDescreption(e)
  };
  console.log('editDescreption', editDescreption);

  const onSaveHandler = () => {
    const modifiedOn = moment().format(DATE_CONFIG.DATE_TIME_FORMAT);
    console.log('selectedList', selectedList);
    const updateNotes = {
      id: selectedList.id,
      note: editNoteTitle ? editNoteTitle : selectedList.note,
      description: editDescreption,
      sharingWith: selectedList.sharingWith,
      isActive: true,
      clientId: selectedList.clientId,
      type: selectedList.type,
      createdOn: selectedList.createdOn,
      modifiedOn,
      modifiedBy: createdBy ? createdBy : "",
    }

    const updatedArray = {
      ...selectedList,
      note: editNoteTitle ? editNoteTitle : selectedList.note,
      description: editDescreption ? editDescreption : selectedList.description
    }
    setSelectedList(updatedArray);
    //lodash with setSelectedList
    const notesArray = _.map(allNotes, (noteDetails) => {
      if (noteDetails.id === selectedList.id) {
        return {
          ...noteDetails,
          note: editNoteTitle ? editNoteTitle : selectedList.note,
          description: editDescreption ? editDescreption : selectedList.description
        };
      }
      return noteDetails;
    });
    console.log('notesArray',notesArray);
    setAllNotes(notesArray)
    console.log('updatedArray', updatedArray);
    setEditClick(false)
  };

  const myTheme = createTheme({});
  const handleDialogOpen = () => {
    setOptionDialog(!optionDialog);
  };

  const handleSelectedItem = (data) => {
    console.log('data', data);
    setEditClick(false)
    setSelectedList(data)
  }
  const onEditHandler = (data) => {
    setSelectedList(data)
    setEditNoteTitle(data.note)
    console.log('data', data);
    setEditClick(true)
  }

  const closeDeleteDialog = () => {
    setDeletePopupOpen(false)
  }
  const closeDeleteSuccessDialog = () => {
    setDeletePopupSuccessOpen(false);
    setDeleteNoteTypeId();
  }
  const onDeleteDialogYesClick = () => {
    setDeleteNoteTypeId(selectedList.type)
    const removeList = notesList;
    const updatedDataDelete = _.filter(removeList, ({ id }) => id !== selectedList.id)


    setAllNotes(updatedDataDelete);
  

    dispatch(DeleteNote(selectedList.id))
      .unwrap()
      .then((resp) => {
        handleClose();
        dispatch(fetchAllnotes(1));
        setDeletePopupSuccessOpen(true);
        setSelectedList(updatedDataDelete[0]);
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      });
      closeDeleteDialog()
  }
  const onDeleteHandler = (data) => {

    const removeList = notesList;
    // const updatedDataDelete = _.filter(removeList, ({ id }) => id !== data.id)


    // setAllNotes(updatedDataDelete);
    // setSelectedList(updatedDataDelete[0]);

    // dispatch(DeleteNote(data.id))
    //   .unwrap()
    //   .then((resp) => {
    //     handleClose();
    //     dispatch(
    //       closeSnackBar({
    //         open: true,
    //         message: "Notes deleted successfully",
    //         type: "success"
    //       })
    //     );
    //     dispatch(fetchAllnotes(1));
    //   })
    //   .catch((err) => {
    //     dispatch(
    //       closeSnackBar({
    //         open: true,
    //         message: err.message,
    //         type: "error"
    //       })
    //     );
    //   });

    setDeletePopupOpen(true)
  }
  const handleNoteChanger = (e) => {
    setEditNoteTitle(e.target.value);
    console.log('e', e);

  }

  //Filter handler
  const selectedFilterHandler = (data) => {
    console.log('data', data);
    if (data.id == 0) {
      const list = _.filter(notesList);
      setAllNotes(list);
      setEditClick(false);
      setSelectedList(list[0]);
      console.log('list', list);
    }
    else {
      const list = _.filter(notesList, item => item.type === data.id);
      setAllNotes(list);
      console.log('list', list);
      setEditClick(false);
      setSelectedList(list[0]);
    }
    setAnchor(false)
  }

  // ON FILTER BUTTON CLICK
  const showHideFilter = (e) => {
    setAnchor(e.currentTarget);
  };
  // FILTER BUTTON CLOSE
  const handleClose = () => setAnchor(false);
  const filterVisibleState = Boolean(anchor);
  return (
    <>
      <Box sx={ClientStyles().noteButtonSection}>
        <Button
          id="basic-button"
          size="medium"
          aria-controls={filterVisibleState ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={filterVisibleState ? "true" : undefined}
          sx={CommonStyleConstants().filterButton}
          onClick={showHideFilter}
        >
          <Tune sx={{ color: (theme) => theme.palette.button.main }} /> {locales[language].FILTER}
          <KeyboardArrowDownIcon sx={{ color: (theme) => theme.palette.background.KeyboardArrowDown }} />
        </Button>
        <Menu
          id="basic-menu"
          anchorEl={anchor}
          open={filterVisibleState}
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button"
          }}
        >
          {FilterDropDownData &&
            FilterDropDownData?.map((option) => (
              <MenuItem key={option.name} value={option.name} sx={ClientStyles().filterListBg}
                onClick={() => selectedFilterHandler(option)}>
                <Box sx={ClientStyles().notesBorder}>{option.name}</Box>
              </MenuItem>
            ))}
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
                  <ListItemButton onClick={() => handleSelectedItem(data)} sx={ClientStyles().listButtonStyle}>
                    <Box>

                      <Typography sx={ClientStyles().notesListTitle} dangerouslySetInnerHTML={{ __html: data.note.replace(/<\/?[^>]+(>|$)/g, "") }} />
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
            editClick ?
              <>
                <TextField
                  id="name"
                  label="Name"
                  variant="outlined"
                  placeholder="Note Title"
                  value={editNoteTitle}
                  onChange={(e) => { handleNoteChanger(e) }}
                />

                <JEditor value={selectedList.description} onChange={(e) => onEditorChange(e)} sx={{ height: "100vh" }}>

                </JEditor>
                <Button onClick={() => onSaveHandler()}>Save</Button>
              </> :
              <Paper variant="outlined" sx={ClientStyles().notesPaperDetails}>
                <Button onClick={() => onEditHandler(selectedList)}>Edit</Button>
                <Button onClick={() => onDeleteHandler(selectedList)}>Delete</Button>
                {/* <Typography dangerouslySetInnerHTML={{ __html: selectedList.note }} /> */}
                <Typography sx={ClientStyles().notesListTitle}>{selectedList.note}</Typography>
                <Typography dangerouslySetInnerHTML={{ __html: selectedList.description }} />
              </Paper>
          }

        </Grid>
      </Grid>
      <AddNotes isOpen={optionDialog} onClose={handleDialogOpen} />
      <DeleteNotes deletePopupOpen={deletePopupOpen} closeDeleteDialog={closeDeleteDialog} selectedList={selectedList} onDeleteDialogYesClick={onDeleteDialogYesClick} />
      <DeleteSuccess deletePopupSuccessOpen={deletePopupSuccessOpen} selectedList={selectedList}  closeDeleteSuccessDialog={closeDeleteSuccessDialog} deleteNoteTypeId={deleteNoteTypeId}/>
    </>
  );
};

export default Notes;
