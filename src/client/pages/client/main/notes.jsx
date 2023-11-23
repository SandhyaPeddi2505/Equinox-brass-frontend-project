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
  TextField,
  CircularProgress,
  FormControl,
  InputLabel,
  Select
} from "@mui/material";
import React, { lazy, useState, useEffect } from "react";
import CommonStyleConstants from "@components/CommonStyleConstants";
import ClientStyles from "../ClientStyleConstants";
import { Tune } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import moment from "moment";
import { TIME_FORMAT, FilterAllTypes, REGEX, ACTION_OPTIONS } from "@config/app-config";
import { locales } from "@translations";
import {
  fetchSharingOptionsListing,
  fetchGetNoteType,
  fetchAllnotes,
  CreateNote,
  DeleteNote,
  UpdateNote
} from "@redux/slices/notesSlice";
import { closeSnackBar } from "@redux/slices/global";
import { Controller, useForm } from "react-hook-form";
import JoditEditor from "jodit-react";

import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import EditAction from "@assets/images/svg/editAction.svg";
import { useDispatch, useSelector } from "react-redux";
import _, { first as _first } from "lodash";
import { useMsal, useAccount } from "@azure/msal-react";
import Backdrop from "@components/loader";

import { getDateFormatByCountry } from "@utils/date";
import { encryptData, getSelectedCountryCode } from "@utils/common";
import { modifyNotesList } from "@utils/client";
import AnatomicalNote from "./anatomicalNote";

const AddNotes = lazy(() => import("../dialog/addNotes"));
const DeleteSuccess = lazy(() => import("../dialog/deleteSuccess"));
const DeleteNotes = lazy(() => import("../dialog/deleteNote"));
const DeleteAnatomicalNote = lazy(() => import("../dialog/deleteAnatomicalNote"));
const ActionMenu = lazy(() => import("@components/actionMenu"));
const Notes = (props) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    register
  } = useForm();

  const dispatch = useDispatch();
  const {
    clientId,
    sharingOptions,
    noteTypes,
    notesList,
    hidefilter,
    viewOnlyGeneralNotes,
    viewSoapNotes,
    manageSoapNotes
  } = props;
  const { accounts } = useMsal();
  const account = useAccount(accounts[0] || {});
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;

  const [allNotes, setAllNotes] = useState(modifyNotesList(notesList));
  const [selectedList, setSelectedList] = useState(_first(modifyNotesList(notesList)));
  const [editClick, setEditClick] = useState(false);
  const [editDescreption, setEditDescreption] = useState(selectedList?.description);
  const [addDescreption, setAddDescreption] = useState();
  const [editNoteTitle, setEditNoteTitle] = useState(selectedList?.note);
  const [addNoteTitle, setAddNoteTitle] = useState();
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
  const [typeId, setTypeId] = useState();
  const [action, setAction] = useState();
  const [loading, setLoading] = useState(false);
  const [displayCountError, setDisplayCountError] = useState(false);
  const globalReducer = useSelector((state) => state.globalReducer);
  const [characterCount, setCharacterCount] = useState(0);
  const [showLoader, setshowLoader] = useState(true);

  const { language } = globalReducer;
  const maxCharacters = 300;
  const FilterDropDownData = FilterAllTypes;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;

  useEffect(() => {
    dispatch(fetchSharingOptionsListing())
      .unwrap()
      .then((resp) => {
        setshowLoader(false);
      })
      .catch(() => {
        setshowLoader(false);
      });
    dispatch(fetchGetNoteType());
  }, []);

  useEffect(() => {
    if (clientId) {
      dispatch(fetchAllnotes(clientId));
    }
  }, [clientId]);

  function removeHtmlTagsAndCountCharacters(input) {
    const plainText = input.replace(/<[^>]*>/g, "");
    const normalizedText = plainText.replace(/&nbsp;/g, " ");
    const characterCount = normalizedText.length;
    return characterCount;
  }

  const onEditorChange = (e) => {
    const cleanedContent = e.replace(REGEX.CLEANTEXTEDIOR, "");
    const contentLength = removeHtmlTagsAndCountCharacters(e);
    setCharacterCount(contentLength);
    if (contentLength > maxCharacters) {
      setDisplayCountError(true);
    } else {
      setDisplayCountError(false);
    }
    setEditDescreption(e);
  };
  const onEditorDiscriptionChange = (e) => {
    setAddDescreption(e);
    const cleanedContent = e.replace(REGEX.CLEANTEXTEDIOR, "");
    const contentLength = removeHtmlTagsAndCountCharacters(e);

    if (contentLength > maxCharacters) {
      setDisplayCountError(true);
    } else {
      setDisplayCountError(false);
    }
    setcleanEditor(cleanedContent);
    setListenEditor(false);

    if (contentLength > maxCharacters) {
      const currentContent = cleanedContent;
      const truncatedContent = currentContent.slice(0, maxCharacters);
      setcleanEditor(truncatedContent);
      setCharacterCount(contentLength);
    } else {
      setCharacterCount(contentLength);
    }
  };

  const addHandelDropChange = () => {};
  const onEditSaveHandler = () => {
    const modifiedOn = new Date();

    if (characterCount <= maxCharacters) {
      const updateNotes = {
        id: selectedList.id,
        note: editNoteTitle || selectedList.note,
        description:
          ((editDescreption || selectedList.editDescreption) &&
            encryptData(editDescreption || selectedList.editDescreption)) ||
          "",

        sharingWith: selectedList.sharingWith,
        isActive: true,
        clientId: selectedList.clientId,
        type: selectedTypeId || selectedList.type,
        createdOn: selectedList.createdOn,
        modifiedOn,
        modifiedBy: createdBy || ""
      };

      const updatedArray = {
        ...selectedList,
        modifiedOn,
        modifiedBy: createdBy || "",
        note: editNoteTitle || selectedList.note,
        description: editDescreption || selectedList.description,
        type: selectedTypeId || selectedList.type
      };
      setSelectedList(updatedArray);
      // setSelectedList(updatedArray);
      editNoteTitle.length && editDescreption.length ? setSelectedList(updatedArray) : "";
      const notesArray = _.map(allNotes, (noteDetails) => {
        if (noteDetails.id === selectedList.id) {
          return {
            ...noteDetails,
            modifiedOn,
            modifiedBy: createdBy || "",
            note: editNoteTitle || selectedList.note,
            description: editDescreption || selectedList.description,
            type: selectedTypeId || selectedList.type
          };
        }
        return noteDetails;
      });
      setTypeId(selectedTypeId || selectedList.type);
      setAction("updated");
      setLoading(true);
      editNoteTitle.length && editDescreption.length
        ? dispatch(UpdateNote(updateNotes))
            .unwrap()
            .then((resp) => {
              setDeletePopupSuccessOpen(true);
              handleClose();
              setAllNotes(notesArray);
              setEditClick(false);
              setAddNoteTitle("");
              setSelectedType();
              dispatch(fetchAllnotes(clientId))
                .unwrap()
                .then((resp) => {
                  if (viewOnlyGeneralNotes) {
                    setAllNotes(modifyNotesList(resp?.data.filter((note) => note?.type === 2)));
                    setLoading(false);
                  } else {
                    setLoading(false);

                    setAllNotes(modifyNotesList(resp?.data));
                  }
                })
                .catch((err) => {
                  setLoading(false);
                });
            })
            .catch((err) => {
              setLoading(false);
              dispatch(
                closeSnackBar({
                  open: true,
                  message: err.message,
                  type: "error"
                })
              );
            })
        : "";
    }
  };

  const onEditCancleHandler = () => {
    setEditClick(false);
  };
  const onAddHandler = () => {
    const createdOn = new Date();
    if (characterCount <= maxCharacters) {
      const addNotes = {
        note: addNoteTitle || "",
        description: addDescreption ? encryptData(addDescreption) : "",
        sharingWith: null,
        isActive: true,
        clientId,
        type: selectedTypeId,
        createdOn,
        createdBy
      };
      if (selectedTypeId === 1) {
        addNotes.anatomicalNote = anatomicalNotes;
      }
      setAddNoteObj(addNotes);
      setTypeId(selectedTypeId);
      cleanEditor ? setListenEditor(false) : setListenEditor(true);
      if (addNoteTitle && cleanEditor) {
        setAction("added");
        setLoading(true);
        dispatch(CreateNote(addNotes))
          .unwrap()
          .then((resp) => {
            setLoading(false);
            setDeletePopupSuccessOpen(true);
            setAddNoteTitle("");
            setAddNewClientClick(false);
            setEditClick(false);
            setSelectedType();
            deleteAnatomicalNotes();
            dispatch(fetchAllnotes(clientId))
              .unwrap()
              .then((resp) => {
                if (viewOnlyGeneralNotes) {
                  setAllNotes(modifyNotesList(resp?.data.filter((note) => note?.type === 2)));
                  setSelectedList(_first(modifyNotesList(resp?.data)));
                } else {
                  setAllNotes(modifyNotesList(resp?.data));
                  setSelectedList(_first(modifyNotesList(resp?.data)));
                }
              })
              .catch((err) => {
                setLoading(false);
                dispatch(
                  closeSnackBar({
                    open: true,
                    message: err.message,
                    type: "error"
                  })
                );
              });
            setSelectedType("");
            setAddDescreption("");
            handleDialogSharingDialog();
          })
          .catch((err) => {
            setLoading(false);
            dispatch(
              closeSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
          });
        setDisplayCountError(false);
      }
    } else {
      setDisplayCountError(true);
    }
  };

  const handleDialogSharingDialog = () => {
    setOptionSharingDialog(false);
  };
  const onAddCancleHandler = () => {
    setSelectedType(null);
    setAddNoteTitle("");
    setAddDescreption("");
    setAddNewClientClick(false);
    setEditClick(false);
    deleteAnatomicalNotes();
  };
  const handleDialogOpen = (e) => {
    setNewAnchor(e.currentTarget);
    reset();
  };

  const handleSelectedItem = (data) => {
    setEditClick(false);
    setSelectedList(data);
  };
  const onEditHandler = (data) => {
    setSelectedList(data);
    setEditNoteTitle(data.note);
    setEditClick(true);
  };

  const closeDeleteDialog = () => {
    setDeletePopupOpen(false);
  };
  const closeDeleteSuccessDialog = () => {
    setDeletePopupSuccessOpen(false);
    setDeleteNoteTypeId();
    setTypeId();
    setAction();
  };

  const onDeleteDialogYesClick = () => {
    setTypeId(selectedList.type);
    setAction("deleted");
    setDeleteNoteTypeId(selectedList.type);
    const removeList = modifyNotesList(notesList);
    const updatedDataDelete = _.filter(removeList, ({ id }) => id !== selectedList.id);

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
    closeDeleteDialog();
  };
  const onDeleteHandler = (data) => {
    setDeletePopupOpen(true);
  };
  const handleNoteChanger = (e) => {
    setEditNoteTitle(e.target.value);
  };
  const handleAddNoteChanger = (e) => {
    setAddNoteTitle(e.target.value);
  };

  // Filter handler
  const selectedFilterHandler = (data) => {
    if (data.id == 0) {
      const list = _.filter(modifyNotesList(notesList));
      setAllNotes(list);
      setEditClick(false);
      setSelectedList(list[0]);
    } else {
      const list = _.filter(modifyNotesList(notesList), (item) => item.type === data.id);
      setAllNotes(list);
      setEditClick(false);
      setSelectedList(list[0]);
    }
    setAnchor(false);
    setAddNewClientClick(false);
  };
  const handleSelectedType = (data) => {
    setAddNewClientClick(true);
    setSelectedType(data.id);
    setNewAnchor(false);
  };
  const ChangeSelectedType = (data) => {
    setSelectedType(data.id);
  };

  const showHideFilter = (e) => {
    setAnchor(e.currentTarget);
  };

  const onSubmit = (data) => {
    reset();
  };

  const handleClose = () => setAnchor(false);
  const newhandleClose = () => setNewAnchor(false);
  const filterVisibleState = Boolean(anchor);
  const newFilterVisibleState = Boolean(newAnchor);
  const filteredNoteTypes =
    !manageSoapNotes || viewOnlyGeneralNotes
      ? noteTypes?.filter((option) => option.noteTypeName === "General Notes")
      : noteTypes;
  const renderEditImg = (note) => {
    if (note?.type !== 1) {
      return (
        <img
          style={{ marginRight: "14px", cursor: "pointer" }}
          src={EditAction}
          onClick={() => onEditHandler(selectedList)}
        />
      );
    }
  };
  const [openAnatomicalNote, setOpenAnatomicalNote] = useState(false);
  const [anatomicalNotes, setAnatomicalNotes] = useState({
    topRight: "",
    topFront: "",
    topLeft: "",
    topBack: "",
    bottomRight: "",
    bottomFront: "",
    bottomLeft: "",
    bottomBack: ""
  });
  const handleAnatomicalNote = () => {
    setOpenAnatomicalNote(true);
  };
  const onClose = () => {
    setOpenAnatomicalNote(false);
  };
  const deleteAnatomicalNotes = () => {
    setAnatomicalNotes({
      topRight: "",
      topFront: "",
      topLeft: "",
      topBack: "",
      bottomRight: "",
      bottomFront: "",
      bottomLeft: "",
      bottomBack: ""
    });
  };
  const isAnatomicalNotEmpty = Object.values(anatomicalNotes)?.some((item) => {
    return item !== "";
  });
  const isAnatomicalNotesEmpty =
    selectedList &&
    selectedList?.anatomicalNote &&
    Object.values(selectedList?.anatomicalNote)?.some((item) => {
      return item && item !== "";
    });
  const [openDeleteAnatomicalDialog, setOpen] = useState(false);
  const [openAnatomicalDialogInReadMode, setOpenInReadMode] = useState(false);
  return (
    <>
      {showLoader ? (
        <Backdrop open={showLoader} />
      ) : (
        <>
          <Box sx={ClientStyles().noteButtonSection}>
            {!hidefilter ? (
              ""
            ) : (
              <>
                <Button
                  mr={1}
                  id="basic-button"
                  size="medium"
                  aria-controls={filterVisibleState ? "basic-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={filterVisibleState ? "true" : undefined}
                  sx={ClientStyles().filterButton}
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
                      <MenuItem
                        key={option.name}
                        value={option.name}
                        sx={ClientStyles().filterListBg}
                        onClick={() => selectedFilterHandler(option)}
                      >
                        <Box sx={ClientStyles().notesBorder}>{option.name}</Box>
                      </MenuItem>
                    ))}
                </Menu>
              </>
            )}
            <Button
              id="add-notes-button"
              autoFocus
              aria-controls={newFilterVisibleState ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={newFilterVisibleState ? "true" : undefined}
              sx={CommonStyleConstants().saveChangesButton}
              onClick={(e) => handleDialogOpen(e)}
              disabled={selectedTypeId === 1 || selectedTypeId === 2}
            >
              + {locales[language].ADDNOTES}
            </Button>
            <Menu
              id="add-notes-menu"
              anchorEl={newAnchor}
              open={newFilterVisibleState}
              onClose={newhandleClose}
              MenuListProps={{
                "aria-labelledby": "add-notes-button"
              }}
              PaperProps={CommonStyleConstants().dropdownBackground}
            >
              {filteredNoteTypes &&
                filteredNoteTypes?.map((option) => (
                  <MenuItem
                    key={option.noteTypeName}
                    value={option.noteTypeName}
                    sx={ClientStyles().filterListBg}
                    onClick={() => handleSelectedType(option)}
                  >
                    <Box sx={ClientStyles().notesBorder}>{option.noteTypeName}</Box>
                  </MenuItem>
                ))}
            </Menu>
          </Box>
          <Grid container spacing={2} sx={{ marginTop: "12px" }}>
            <Grid item lg={4} md={4}>
              {modifyNotesList(notesList)?.length ? (
                <Paper variant="outlined" sx={ClientStyles().notesPaper}>
                  {allNotes?.map((data) => (
                    <List
                      sx={
                        String(data.id) === String(selectedList.id)
                          ? ClientStyles().roleListNewNote
                          : ClientStyles().rolesList
                      }
                    >
                      <ListItem sx={{ paddingLeft: "0", paddingRight: "0" }} disableGutters>
                        <ListItemButton
                          disableRipple
                          onClick={() => handleSelectedItem(data)}
                          sx={ClientStyles().listButtonStyle}
                        >
                          <Box sx={{ width: "100%" }}>
                            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                              <Typography
                                sx={ClientStyles().notesListTitle}
                                dangerouslySetInnerHTML={{ __html: data?.note?.replace(/<\/?[^>]+(>|$)/g, "") }}
                              />
                              {data.type == "1" ? (
                                <Chip label={locales[language].SOAP} size="small" sx={ClientStyles().blueChip}></Chip>
                              ) : (
                                <Chip
                                  label={locales[language].GENERAL}
                                  size="small"
                                  sx={ClientStyles().orangeChip}
                                ></Chip>
                              )}
                            </Box>

                            <Typography sx={ClientStyles().notesTimeDate}>
                              {data?.modifiedOn ? (
                                <>
                                  {locales[language].MODIFIED_DATE}
                                  <span style={ClientStyles().notesTypoLabel}>
                                    {moment(data?.modifiedOn).format(dateFormat)}I{" "}
                                    {moment(data?.modifiedOn).format(TIME_FORMAT.TIME)}
                                  </span>
                                </>
                              ) : (
                                <>
                                  {locales[language].CREATED_DATE} {moment(data?.createdOn).format(dateFormat)} I
                                  <span style={ClientStyles().notesTypoLabel}>
                                    {moment(data?.createdOn).format(TIME_FORMAT.TIME)}
                                  </span>
                                </>
                              )}
                            </Typography>
                            <Typography sx={ClientStyles().notesTimeDate}>
                              {data?.modifiedByName ? (
                                <>
                                  {locales[language].MODIFIED_BY}
                                  <span style={ClientStyles().notesTypoLabel}>{data?.modifiedByName}</span>
                                </>
                              ) : (
                                <>
                                  {locales[language].CREATED_BY}{" "}
                                  <span style={ClientStyles().notesTypoLabel}>{data?.createdByName}</span>
                                </>
                              )}
                            </Typography>
                          </Box>
                        </ListItemButton>
                      </ListItem>
                    </List>
                  ))}
                </Paper>
              ) : (
                ""
              )}
            </Grid>
            <Grid item lg={8} md={8}>
              {addNewClientClick ? (
                <Box>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                      <Grid item lg={8} md={8} xl={8} className="add-note-type">
                        <Controller
                          name="note"
                          control={control}
                          rules={{
                            required: locales[language].NOTE_TITLE
                          }}
                          render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <TextField
                              label={locales[language].NOTES_TITLE}
                              variant="outlined"
                              fullWidth
                              margin="normal"
                              error={!!errors.note}
                              value={value}
                              helperText={errors.note ? errors.note.message : null}
                              placeholder={locales[language].NOTE_ENTER}
                              onChange={(e) => {
                                onChange(e);
                                handleAddNoteChanger(e);
                              }}
                              sx={ClientStyles().dialogTextField}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={4} md={4} xl={4}>
                        <Box>
                          <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-standard-label">
                              {" "}
                              {locales[language].NOTE_TYPE}
                            </InputLabel>
                            <Select
                              labelId="demo-simple-select-standard-label"
                              id="demo-simple-select-standard"
                              onChange={addHandelDropChange}
                              label={locales[language].NOTE_TYPE}
                              defaultValue={
                                selectedTypeId == 1 ? noteTypes[0]?.noteTypeName : noteTypes[1]?.noteTypeName
                              }
                              className="edit-type-note"
                            >
                              {filteredNoteTypes &&
                                filteredNoteTypes?.map((option) => (
                                  <MenuItem
                                    key={option.noteTypeName}
                                    value={option.noteTypeName}
                                    sx={ClientStyles().filterListBg}
                                    onClick={() => ChangeSelectedType(option)}
                                  >
                                    <Box sx={ClientStyles().notesBorder}>{option.noteTypeName}</Box>
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        </Box>
                      </Grid>
                    </Grid>
                    <Controller
                      name="editorContent"
                      control={control}
                      rules={{
                        required: locales[language].NOTE_DESC
                      }}
                      render={({ field: { onChange, value }, fieldState: { error } }) => (
                        <>
                          <JoditEditor onChange={(e) => onEditorDiscriptionChange(e)} value={value} />
                          <Typography sx={ClientStyles().errorMessage}>{listenEditor ? error?.message : ""}</Typography>
                          <Typography>
                            {locales[language].CHARACTERS}: {characterCount}/{maxCharacters}
                          </Typography>
                          <Box sx={ClientStyles().errorMessage}>
                            {displayCountError ? locales[language].MAX_CHARACTERS : ""}
                          </Box>
                        </>
                      )}
                    />
                    <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "16px" }}>
                      <Box sx={{ display: "flex", gap: "10px", paddingTop: "5px" }}>
                        {selectedTypeId === 1 && !isAnatomicalNotEmpty && (
                          <Typography onClick={handleAnatomicalNote} sx={ClientStyles().anatomicalNotesButton}>
                            + {locales[language].ADD_ANATOMICAL_NOTE}
                          </Typography>
                        )}
                        {selectedTypeId === 1 && isAnatomicalNotEmpty && (
                          <>
                            <Typography sx={ClientStyles().anatomicalNotesButton}>
                              {locales[language].ADDED_ANATOMICAL_NOTE}
                            </Typography>
                            <ActionMenu
                              options={[ACTION_OPTIONS.EDIT]}
                              handleAction={handleAnatomicalNote}
                              isIconMenu={true}
                            />
                            <ActionMenu
                              options={[ACTION_OPTIONS.DELETE]}
                              handleAction={() => setOpen(true)}
                              isIconMenu={true}
                            />
                          </>
                        )}
                      </Box>
                      <Box>
                        <Button sx={ClientStyles().canceNotesButton} onClick={() => onAddCancleHandler()}>
                          Cancel
                        </Button>
                        <Button sx={ClientStyles().addNotesButton} type="submit" onClick={() => onAddHandler()}>
                          {loading ? (
                            <>
                              {locales[language].SAVE}{" "}
                              <CircularProgress sx={{ marginLeft: "10px" }} color="inherit" size={16} />
                            </>
                          ) : (
                            locales[language].SAVE
                          )}
                        </Button>
                      </Box>
                    </Box>
                  </form>
                </Box>
              ) : (
                <Box>
                  {editClick ? (
                    <>
                      <Grid container spacing={2}>
                        <Grid item lg={8} md={8} xl={8}>
                          <TextField
                            id="note"
                            label={locales[language].NOTES_TITLE}
                            variant="outlined"
                            placeholder={locales[language].NOTE_ENTER}
                            value={editNoteTitle}
                            sx={ClientStyles().dialogTextField}
                            onChange={(e) => {
                              handleNoteChanger(e);
                            }}
                          />
                          <Box sx={ClientStyles().errorMessage}>
                            {editNoteTitle.length ? "" : locales[language].NOTE_TITLE}
                          </Box>
                        </Grid>
                        <Grid item lg={4} md={4} xl={4}>
                          <Box>
                            <FormControl fullWidth>
                              <InputLabel id="demo-simple-select-standard-label">
                                {" "}
                                {locales[language].NOTE_TYPE}
                              </InputLabel>
                              <Select
                                labelId="demo-simple-select-standard-label"
                                id="demo-simple-select-standard"
                                onChange={addHandelDropChange}
                                label={locales[language].NOTE_TYPE}
                                defaultValue={
                                  selectedList.type == 1 ? noteTypes[0]?.noteTypeName : noteTypes[1]?.noteTypeName
                                }
                                fullWidth
                                className="edit-type-note"
                                MenuProps={CommonStyleConstants().selectDropDownBG}
                              >
                                {filteredNoteTypes &&
                                  filteredNoteTypes?.map((option) => (
                                    <MenuItem
                                      key={option.noteTypeName}
                                      value={option.noteTypeName}
                                      sx={ClientStyles().filterListBg}
                                      onClick={() => ChangeSelectedType(option)}
                                    >
                                      <Box sx={ClientStyles().notesBorder}>{option.noteTypeName}</Box>
                                    </MenuItem>
                                  ))}
                              </Select>
                            </FormControl>
                          </Box>
                        </Grid>
                      </Grid>
                      <Box sx={{ marginTop: "16px" }}>
                        <JoditEditor
                          value={selectedList.description}
                          onChange={(e) => onEditorChange(e)}
                          sx={{ height: "100vh" }}
                        ></JoditEditor>
                      </Box>
                      <Typography>
                        {locales[language].CHARACTERS} : {characterCount}/{maxCharacters}
                      </Typography>
                      <Box sx={ClientStyles().errorMessage}>
                        {" "}
                        {editDescreption?.length ? "" : locales[language].NOTE_DESC}
                      </Box>
                      <Box sx={ClientStyles().errorMessage}>
                        {displayCountError ? locales[language].MAX_CHARACTERS : ""}
                      </Box>
                      <Box sx={{ display: "flex", justifyContent: "end", marginTop: "16px" }}>
                        <Button sx={ClientStyles().canceNotesButton} onClick={() => onEditCancleHandler()}>
                          Cancel
                        </Button>
                        <Button sx={ClientStyles().addNotesButton} type="submit" onClick={() => onEditSaveHandler()}>
                          {loading ? (
                            <>
                              {locales[language].SAVE}{" "}
                              <CircularProgress sx={{ marginLeft: "10px" }} color="inherit" size={16} />
                            </>
                          ) : (
                            locales[language].SAVE
                          )}
                        </Button>
                      </Box>
                    </>
                  ) : notesList?.length ? (
                    <Paper variant="outlined" sx={ClientStyles().notesPaperDetails}>
                      <Box sx={{ display: "flex", justifyContent: "end" }}>{renderEditImg(selectedList)}</Box>
                      <Box sx={ClientStyles().mainContent}>
                        <Typography sx={ClientStyles().notesListTitle}>{selectedList?.note}</Typography>
                        <Box sx={{ display: "flex" }}>
                          <Box sx={ClientStyles().defaultContent}>
                            {selectedList?.modifiedByName ? selectedList?.modifiedByName : selectedList?.createdByName}
                          </Box>
                          <FiberManualRecordRoundedIcon
                            fontSize="1px"
                            sx={ClientStyles().fiberManualRecordRoundedIcon}
                          />
                          <Box sx={ClientStyles().defaultContent}>
                            {selectedList?.modifiedOn
                              ? moment(selectedList?.modifiedOn).format(dateFormat)
                              : moment(selectedList?.createdOn).format(dateFormat)}{" "}
                            |
                            {selectedList?.modifiedOn
                              ? moment(selectedList?.modifiedOn).format(TIME_FORMAT.TIME)
                              : moment(selectedList?.createdOn).format(TIME_FORMAT.TIME)}
                          </Box>
                        </Box>
                      </Box>

                      <Typography dangerouslySetInnerHTML={{ __html: selectedList?.description }} />
                      {selectedList?.type === 1 && isAnatomicalNotesEmpty && (
                        <Typography
                          onClick={() => {
                            setOpenInReadMode(true);
                            handleAnatomicalNote();
                          }}
                          sx={{ ...ClientStyles().anatomicalNotesButton, marginTop: "20px" }}
                        >
                          {locales[language].VIEW_ANATOMICAL_NOTE}
                        </Typography>
                      )}
                    </Paper>
                  ) : (
                    locales[language].NOTE_DATA
                  )}
                </Box>
              )}
            </Grid>
          </Grid>

          <DeleteNotes
            deletePopupOpen={deletePopupOpen}
            closeDeleteDialog={closeDeleteDialog}
            selectedList={selectedList}
            onDeleteDialogYesClick={onDeleteDialogYesClick}
          />
          <DeleteSuccess
            deletePopupSuccessOpen={deletePopupSuccessOpen}
            selectedList={selectedList}
            closeDeleteSuccessDialog={closeDeleteSuccessDialog}
            action={action}
            typeId={typeId}
          />
          {openAnatomicalNote && (
            <AnatomicalNote
              open={openAnatomicalNote}
              onClose={onClose}
              anatomicalNotes={openAnatomicalDialogInReadMode ? selectedList?.anatomicalNote : anatomicalNotes}
              setAnatomicalNotes={setAnatomicalNotes}
              deleteAnatomicalNotes={deleteAnatomicalNotes}
              isAnatomicalNotEmpty={isAnatomicalNotEmpty}
              openInReadMode={openAnatomicalDialogInReadMode}
              setOpenInReadMode={setOpenInReadMode}
            />
          )}
          <DeleteAnatomicalNote
            open={openDeleteAnatomicalDialog}
            closeDeleteDialog={() => setOpen(false)}
            onYesClick={() => {
              deleteAnatomicalNotes();
              setOpen(false);
            }}
          />
        </>
      )}
    </>
  );
};

export default Notes;
