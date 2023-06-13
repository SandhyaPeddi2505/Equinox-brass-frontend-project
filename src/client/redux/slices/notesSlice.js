import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { NOTES } from "@config/api-config";
import { apiCall } from "@config/http-config";

const initialState = {
  SharingOptionsListing: { loading: false, data: [], error: "" },
  NoteTypeListing: { loading: false, data: [], error: "" },
  NotesListing: { loading: false, data: [], error: "" },
  CreateNoteListing: { loading: false, data: [], error: "" },
  UpdateNoteListing: { loading: false, data: [], error: "" },
  DeleteNoteListing: { loading: false, data: [], error: "" },
};

export const fetchSharingOptionsListing = createAsyncThunk("notesSlice/fetchSharingOptionsListing", () => {
  return apiCall({ url: NOTES.getSharingOption(), method: "GET" }).then((response) => {
    return response;
    // return {
    //   "status": "Success",
    //   "data": [
    //     {
    //       "id": 1,
    //       "sharingWith": "EveryOne"
    //     },
    //     {
    //       "id": 2,
    //       "sharingWith": "SelectedPractitioner"
    //     },
    //     {
    //       "id": 3,
    //       "sharingWith": "PreferredPractitioner"
    //     },
    //     {
    //       "id": 4,
    //       "sharingWith": "ALLPractitioner"
    //     }
    //   ],
    //   "count": 4
    // };
  });
});

export const fetchGetNoteType = createAsyncThunk("notesSlice/fetchGetNoteType", () => {
  return apiCall({ url: NOTES.getNoteType(), method: "GET" }).then((response) => {
    return response;
    // return {
    //   "status": "Success",
    //   "data": [
    //     {
    //       "id": 2,
    //       "noteTypeName": "GENERAL Notes",
    //       "createdOn": "2023-05-15T11:45:44.121+00:00",
    //       "modifiedOn": null,
    //       "createdBy": "1",
    //       "modifiedBy": null
    //     },
    //     {
    //       "id": 1,
    //       "noteTypeName": "SOAP Notes",
    //       "createdOn": "2023-05-15T11:45:44.121+00:00",
    //       "modifiedOn": null,
    //       "createdBy": "1",
    //       "modifiedBy": null
    //     }
    //   ],
    //   "count": 2
    // };
  });
});
export const fetchAllnotes = createAsyncThunk("notesSlice/fetchAllnotes", (client_id) => {
  return apiCall({ url: NOTES.getNotesByClientId(client_id), method: "GET" }).then((response) => {
    return response;
    // return {
    //   "status": "Success",
    //   "data": [
    //     {
    //       "id": 1,
    //       "note": "Medical Notes",
    //       "description": "Medical Note Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate",
    //       "sharingWith": 2,
    //       "isActive": true,
    //       "clientId": 1,
    //       "type": 1,
    //       "createdOn": "2023-06-11T07:45:44.121+00:00",
    //       "modifiedOn": "2023-06-05T07:06:02.899+00:00",
    //       "createdBy": "1",
    //       "modifiedBy": "1"
    //     },
    //     {
    //       "id": 2,
    //       "note": "General Notes",
    //       "description": "Simple General Note for creating the Note Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate",
    //       "sharingWith": 1,
    //       "isActive": true,
    //       "clientId": 1,
    //       "type": 2,
    //       "createdOn": "2023-06-22T07:08:39.725+00:00",
    //       "modifiedOn": "2023-06-05T07:06:02.899+00:00",
    //       "createdBy": "1",
    //       "modifiedBy": "1"
    //     },
    //     {
    //       "id": 3,
    //       "note": "Client Notes",
    //       "description": "Client Note Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate",
    //       "sharingWith": 2,
    //       "isActive": true,
    //       "clientId": 1,
    //       "type": 1,
    //       "createdOn": "2023-05-18T07:45:44.121+00:00",
    //       "modifiedOn": "2023-06-05T07:06:02.899+00:00",
    //       "createdBy": "1",
    //       "modifiedBy": "1"
    //     },
    //     {
    //       "id": 4,
    //       "note": "4th Notes",
    //       "description": "4thh General Note for creating the Note Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate",
    //       "sharingWith": 1,
    //       "isActive": true,
    //       "clientId": 1,
    //       "type": 2,
    //       "createdOn": "2023-06-010T07:08:39.725+00:00",
    //       "modifiedOn": "2023-06-05T07:06:02.899+00:00",
    //       "createdBy": "1",
    //       "modifiedBy": "1"
    //     },
    //     {
    //       "id": 5,
    //       "note": "5th Notes",
    //       "description": "5thh General Note for creating the Note Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate",
    //       "sharingWith": 1,
    //       "isActive": true,
    //       "clientId": 1,
    //       "type": 2,
    //       "createdOn": "2023-06-009T07:08:39.725+00:00",
    //       "modifiedOn": "2023-06-05T07:06:02.899+00:00",
    //       "createdBy": "1",
    //       "modifiedBy": "1"
    //     },
    //   ],
    //   "count": 1
    // };
  });
});

export const CreateNote = createAsyncThunk("notesSlice/CreateNote", (payload) => {
  return apiCall({ url: NOTES.createNote(payload), method: "POST", data: payload }).then((response) => {
    return response;
  });
});

export const UpdateNote = createAsyncThunk("notesSlice/UpdateNote", (payload) => {
  return apiCall({ url: NOTES.updateNote(payload), method: "PUT", data: payload }).then((response) => {
    return response;
  });
});

export const DeleteNote = createAsyncThunk("notesSlice/DeleteNote", (note_id) => {
  return apiCall({ url: `${NOTES.deleteNote(note_id)}`, method: "DELETE", data: note_id }).then((response) => {
    return response;

  });
});

export const notesSlice = createSlice({
  name: "notesSlice",
  initialState,

  extraReducers: (builder) => {
    builder.addCase(fetchSharingOptionsListing.pending, (state) => {
      state.SharingOptionsListing.loading = true;
      state.SharingOptionsListing.data = [];
      state.SharingOptionsListing.error = "";
    });
    builder.addCase(fetchSharingOptionsListing.fulfilled, (state, action) => {
      state.SharingOptionsListing.loading = false;
      state.SharingOptionsListing.data = action.payload;
      state.SharingOptionsListing.error = "";
    });
    builder.addCase(fetchSharingOptionsListing.rejected, (state, action) => {
      state.SharingOptionsListing.loading = false;
      state.SharingOptionsListing.error = action.error.message;
    });
    builder.addCase(fetchGetNoteType.pending, (state) => {
      state.NoteTypeListing.loading = true;
      state.NoteTypeListing.data = [];
      state.NoteTypeListing.error = "";
    });
    builder.addCase(fetchGetNoteType.fulfilled, (state, action) => {
      state.NoteTypeListing.loading = false;
      state.NoteTypeListing.data = action.payload;
      state.NoteTypeListing.error = "";
    });
    builder.addCase(fetchGetNoteType.rejected, (state, action) => {
      state.NoteTypeListing.loading = false;
      state.NoteTypeListing.error = action.error.message;
    });
    builder.addCase(fetchAllnotes.pending, (state) => {
      state.NotesListing.loading = true;
      state.NotesListing.data = [];
      state.NotesListing.error = "";
    });
    builder.addCase(fetchAllnotes.fulfilled, (state, action) => {
      state.NotesListing.loading = false;
      state.NotesListing.data = action.payload;
      state.NotesListing.error = "";
    });
    builder.addCase(fetchAllnotes.rejected, (state, action) => {
      state.NotesListing.loading = false;
      state.NotesListing.error = action.error.message;
    });
    builder.addCase(CreateNote.pending, (state) => {
      state.CreateNoteListing.loading = true;
      state.CreateNoteListing.data = [];
      state.CreateNoteListing.error = "";
    });
    builder.addCase(CreateNote.fulfilled, (state, action) => {
      state.CreateNoteListing.loading = false;
      state.CreateNoteListing.data = action.payload;
      state.CreateNoteListing.error = "";
    });
    builder.addCase(CreateNote.rejected, (state, action) => {
      state.CreateNoteListing.loading = false;
      state.CreateNoteListing.error = action.error.message;
    });
    builder.addCase(UpdateNote.pending, (state) => {
      state.UpdateNoteListing.loading = true;
      state.UpdateNoteListing.data = [];
      state.UpdateNoteListing.error = "";
    });
    builder.addCase(UpdateNote.fulfilled, (state, action) => {
      state.UpdateNoteListing.loading = false;
      state.UpdateNoteListing.data = action.payload;
      state.UpdateNoteListing.error = "";
    });
    builder.addCase(UpdateNote.rejected, (state, action) => {
      state.UpdateNoteListing.loading = false;
      state.UpdateNoteListing.error = action.error.message;
    });
    builder.addCase(DeleteNote.pending, (state) => {
      state.DeleteNoteListing.loading = true;
      state.DeleteNoteListing.data = [];
      state.DeleteNoteListing.error = "";
    });
    builder.addCase(DeleteNote.fulfilled, (state, action) => {
      state.DeleteNoteListing.loading = false;
      state.DeleteNoteListing.data = action.payload;
      state.DeleteNoteListing.error = "";
    });
    builder.addCase(DeleteNote.rejected, (state, action) => {
      state.DeleteNoteListing.loading = false;
      state.DeleteNoteListing.error = action.error.message;
    });
  }
});

export default notesSlice.reducer;