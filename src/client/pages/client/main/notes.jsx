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
import { Controller, useForm } from "react-hook-form";
// import JoditEditorWithValidation from '@pages/client/richText/JoditEditorWithValidation';
import JoditEditor from 'jodit-react';

const AddNotes = lazy(() => import("../dialog/addNotes"));
const DeleteSuccess = lazy(() => import("../dialog/deleteSuccess"));
const DeleteNotes = lazy(() => import("../dialog/deleteNote"));
import { useDispatch, useSelector } from "react-redux";
import _ from "lodash";
const Notes = (props) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    register
  } = useForm();

  // const { handleSubmit, register, errors, control, reset } = useForm();

  const dispatch = useDispatch();
  const notesList = useSelector((state) => state.notesReducer.NotesListing.data.data);
  const createdBy = getCachedUser().username;
  const { clientId, sharingOptions, noteTypes } = props;

  useEffect(() => {
    dispatch(fetchSharingOptionsListing());
    dispatch(fetchGetNoteType());
    dispatch(fetchAllnotes(clientId));
  }, []);

  const [allNotes, setAllNotes] = useState(notesList);
  const [selectedList, setSelectedList] = useState(notesList?.[0]);//---------
  const [editClick, setEditClick] = useState(false);
  const [editDescreption, setEditDescreption] = useState(selectedList?.description);
  const [addDescreption, setAddDescreption] = useState();
  const [editNoteTitle, setEditNoteTitle] = useState(selectedList?.note);
  const [addNoteTitle, setAddNoteTitle] = useState();
  const [toggleNoteTitle, setToggleNoteTitle] = useState(false);
  const [optionSharingDialog, setOptionSharingDialog] = useState(false);
  const [anchor, setAnchor] = useState(false);
  const [newAnchor, setNewAnchor] = useState(false);
  const [selectedTypeId, setSelectedType] = useState();
  const [addNewClientClick, setAddNewClientClick] = useState(false);
  const [addNotesObj, setAddNoteObj] = useState();
  const [deletePopupOpen, setDeletePopupOpen] = useState(false);
  const [deleteNoteTypeId, setDeleteNoteTypeId] = useState();
  const [deletePopupSuccessOpen, setDeletePopupSuccessOpen] = useState(false);
  const [listenEditor, setListenEditor] = useState(false);
  const [cleanEditor, setcleanEditor] = useState();
  const globalReducer = useSelector((state) => state.globalReducer);

  const { language } = globalReducer;

  const FilterDropDownData = FilterAllTypes;

  const onEditorChange = (e) => {
    setEditDescreption(e)
  };
  const onEditorDiscriptionChange = (e) => {
    setAddDescreption(e);
    const cleanedContent = e.replace(/<\/?[^>]+(>|$)/g, "");
    setcleanEditor(cleanedContent);
    setListenEditor(false)
  };

  const onEditSaveHandler = () => {
    const modifiedOn = moment().format(DATE_CONFIG.DATE_TIME_FORMAT);
    const updateNotes = {
      id: selectedList.id,
      note: editNoteTitle ? editNoteTitle : selectedList.note,
      description: editDescreption?editDescreption:selectedList.editDescreption,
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

    dispatch(UpdateNote(updateNotes))
      .unwrap()
      .then((resp) => {
        handleClose();
        dispatch(
          closeSnackBar({
            open: true,
            message: "Notes added successfully",
            type: "success"
          })
        );
        setAddNoteTitle('');
        dispatch(fetchAllnotes(clientId));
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
    setAllNotes(notesArray)
    setEditClick(false)
  };

  const onEditCancleHandler = () => {
    setEditClick(false)
  }
  const onAddHandler = () => {

    const createdOn = moment().format(DATE_CONFIG.DATE_TIME_FORMAT);
    const addNotes = {
      note: addNoteTitle ? addNoteTitle : '',
      description: addDescreption ? addDescreption : '',
      sharingWith: 1,
      isActive: true,
      clientId: clientId,
      type: selectedTypeId,
      createdOn,
      createdBy,
    }
    setAddNoteObj(addNotes)
    // toggleNoteTitle ?
    //   dispatch(CreateNote(addNotes))
    //     .unwrap()
    //     .then((resp) => {
    //       dispatch(
    //         closeSnackBar({
    //           open: true,
    //           message: "Notes added successfully",
    //           type: "success"
    //         })
    //       );
    //       setAddNoteTitle('');
    //       setAddNewClientClick(false);
    //       setEditClick(false);
    //       dispatch(fetchAllnotes(clientId))
    //       .unwrap()
    //       .then((resp)=>{
    //         allNotes? setAllNotes(allNotes=>[...allNotes,...resp.data]):setAllNotes(resp.data);
    //         setSelectedList(resp.data[0]);
    //       }).catch((err) => {
    //         dispatch(
    //           closeSnackBar({
    //             open: true,
    //             message: err.message,
    //             type: "error"
    //           })
    //         );
    //       })
    //       setSelectedType("");
    //       setAddDescreption('')
    //     })
    //     .catch((err) => {
    //       dispatch(
    //         closeSnackBar({
    //           open: true,
    //           message: err.message,
    //           type: "error"
    //         })
    //       );
    //     }) : " "

    addNoteTitle && cleanEditor ? setOptionSharingDialog(true) : setOptionSharingDialog(false)
    cleanEditor ? setListenEditor(false) : setListenEditor(true)
  };

  const handleDialogSharingDialog = () => {
    setOptionSharingDialog(false)
  }
  const onAddCancleHandler = () => {
    setAddNoteTitle('');
    setAddDescreption('');
    setAddNewClientClick(false);
    setEditClick(false);
  }
  const handleDialogOpen = (e) => {
    setNewAnchor(e.currentTarget);
    setToggleNoteTitle(false);
    reset();
  };

  const handleSelectedItem = (data) => {
    setEditClick(false);
    setSelectedList(data)
  }
  const onEditHandler = (data) => {
    setSelectedList(data)
    setEditNoteTitle(data.note)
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
        dispatch(fetchAllnotes(clientId));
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

    // const removeList = notesList;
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
    //     dispatch(fetchAllnotes(clientId));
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

  }
  const handleAddNoteChanger = (e) => {
    setAddNoteTitle(e.target.value);
    setToggleNoteTitle(true);
  }

  //Filter handler
  const selectedFilterHandler = (data) => {
    if (data.id == 0) {
      const list = _.filter(notesList);
      setAllNotes(list);
      setEditClick(false);
      setSelectedList(list[0]);
    }
    else {
      const list = _.filter(notesList, item => item.type === data.id);
      setAllNotes(list);
      setEditClick(false);
      setSelectedList(list[0]);
    }
    setAnchor(false);
    setAddNewClientClick(false);
  }
  const handleSelectedType = (data) => {
    setAddNewClientClick(true)
    setSelectedType(data.id);
    setNewAnchor(false);
    // setEditClick(false);
  }

  // ON FILTER BUTTON CLICK
  const showHideFilter = (e) => {
    setAnchor(e.currentTarget);
  };

  const onSubmit = (data) => {
    reset();
    console.log(data);
  };
  const SaveSharingWith = (data) => {
    handleDialogSharingDialog()
    const noteAdding = addNotesObj
    noteAdding.sharingWith = data
    setAddNoteObj(noteAdding)

    console.log('noteAdding', noteAdding);
    dispatch(CreateNote(noteAdding))
      .unwrap()
      .then((resp) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: "Notes added successfully",
            type: "success"
          })
        );
        setAddNoteTitle('');
        setAddNewClientClick(false);
        setEditClick(false);
        let newUpdatedNotes = allNotes;

        dispatch(fetchAllnotes(clientId))

          .unwrap()
          .then((resp) => {
            console.log('newUpdatedNotes', newUpdatedNotes);
            notesList?.length ? setAllNotes(resp.data)
              : setAllNotes(resp.data);
            setSelectedList(resp.data[0]);
          }).catch((err) => {
            dispatch(
              closeSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
          })
        setSelectedType("");
        setAddDescreption('')
        handleDialogSharingDialog()
      })
      .catch((err) => {
        dispatch(
          closeSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
      })

  };
  // this is for drop down BUTTON CLOSE
  const handleClose = () => setAnchor(false);
  const newhandleClose = () => setNewAnchor(false);
  const filterVisibleState = Boolean(anchor);
  const newFilterVisibleState = Boolean(newAnchor);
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
          aria-controls={newFilterVisibleState ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={newFilterVisibleState ? "true" : undefined}
          sx={CommonStyleConstants().saveChangesButton}
          onClick={(e) => handleDialogOpen(e)}
        >
          + Add Notes
        </Button>
        <Menu
          id="add-notes-menu"
          anchorEl={newAnchor}
          open={newFilterVisibleState}
          onClose={newhandleClose}
          MenuListProps={{
            "aria-labelledby": "add-notes-button"
          }}
        >
          {noteTypes &&
            noteTypes?.map((option) => (
              <MenuItem key={option.noteTypeName} value={option.noteTypeName} sx={ClientStyles().filterListBg}
                onClick={() => handleSelectedType(option)}>
                <Box sx={ClientStyles().notesBorder}>{option.noteTypeName}</Box>
              </MenuItem>
            ))}
        </Menu>
      </Box>
      <Grid container spacing={2} sx={{ marginTop: "12px" }}>
        <Grid item lg={4}>
          {/* Side List of Notes */}
          {notesList?.length ? <Paper variant="outlined" sx={ClientStyles().notesPaper}>
            {allNotes?.map((data) => (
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
          </Paper> : ''}
        </Grid>
        {/* Text Editor */}
        <Grid item lg={8}>
          {
            addNewClientClick ?
              <Box>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Grid item lg={6}>
                    <Controller
                      name="note"
                      control={control}
                      rules={{
                        required: 'Note Title is Required',
                      }}
                      render={({ field: { onChange, value }, fieldState: { error } }) => (
                        <TextField
                          label={"Note Title"}
                          variant="outlined"
                          fullWidth
                          margin="normal"
                          error={!!errors.note}
                          value={value}
                          helperText={errors.note ? errors.note.message : null}
                          placeholder="Please enter note title"
                          onChange={(e) => {
                            onChange(e);
                            handleAddNoteChanger(e);
                          }}
                          sx={ClientStyles().dialogTextField}
                        />
                      )}
                    />
                  </Grid>
                  <Controller
                    name="editorContent"
                    control={control}
                    rules={{
                      required: 'This field is required',
                    }}
                    render={({ field: { onChange, value }, fieldState: { error } }) => (
                      <>
                        <JoditEditor onChange={(e) => onEditorDiscriptionChange(e)} value={value} />
                        {listenEditor ? error?.message : ''}
                      </>
                    )}
                  />
                  <Button type="submit" onClick={() => onAddHandler()}>Add Note</Button>
                  <Button onClick={() => onAddCancleHandler()}>Cancle</Button>
                </form>
              </Box>
              : <Box>
                {
                  editClick ?
                    <>         
                      <TextField
                        id="note"
                        label={"Note Title"}
                        variant="outlined"
                        placeholder="Please enter note title"
                        value={editNoteTitle}
                        onChange={(e) => { handleNoteChanger(e) }}
                      />
                      <JEditor value={selectedList.description} onChange={(e) => onEditorChange(e)} sx={{ height: "100vh" }}>
                      </JEditor>
                      <Button type="submit" onClick={() => onEditSaveHandler()}>Save</Button>
                      <Button onClick={() => onEditCancleHandler()}>Cancle</Button>
                    </> : notesList?.length ? <Paper variant="outlined" sx={ClientStyles().notesPaperDetails}>
                      <Button onClick={() => onEditHandler(selectedList)}>Edit</Button>
                      <Button onClick={() => onDeleteHandler(selectedList)}>Delete</Button>
                      <Box> {moment(selectedList?.createdOn).format(DATE_CONFIG.DATE_FORMAT)} |{" "}
                        {moment(selectedList?.createdOn).format(TIME_FORMAT.TIME)}
                      </Box>
                      {/* <Typography dangerouslySetInnerHTML={{ __html: selectedList.note }} /> */}
                      <Typography sx={ClientStyles().notesListTitle}>{selectedList?.note}</Typography>
                      <Typography dangerouslySetInnerHTML={{ __html: selectedList?.description }} />
                    </Paper> : "Note data is not available"

                }
              </Box>
          }
        </Grid>
      </Grid>
      <AddNotes isOpen={optionSharingDialog} onClose={handleDialogSharingDialog} sharingOptions={sharingOptions} SaveSharingWith={SaveSharingWith} />
      <DeleteNotes deletePopupOpen={deletePopupOpen} closeDeleteDialog={closeDeleteDialog} selectedList={selectedList} onDeleteDialogYesClick={onDeleteDialogYesClick} />
      <DeleteSuccess deletePopupSuccessOpen={deletePopupSuccessOpen} selectedList={selectedList} closeDeleteSuccessDialog={closeDeleteSuccessDialog} deleteNoteTypeId={deleteNoteTypeId} />
    </>
  );
};

export default Notes;
