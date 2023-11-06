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
  updateAppointmentNotes: { loading: false, data: [], error: "" }
};

export const fetchSharingOptionsListing = createAsyncThunk("notesSlice/fetchSharingOptionsListing", () => {
  return apiCall({ url: NOTES.getSharingOption(), method: "GET" }).then((response) => {
    return response;
  });
});

export const fetchGetNoteType = createAsyncThunk("notesSlice/fetchGetNoteType", () => {
  return apiCall({ url: NOTES.getNoteType(), method: "GET" }).then((response) => {
    return response;
  });
});
export const fetchAllnotes = createAsyncThunk("notesSlice/fetchAllnotes", (client_id) => {
  return apiCall({ url: NOTES.getNotesByClientId(client_id), method: "GET" }).then((response) => {
    return response;
  });
});

export const CreateNote = createAsyncThunk("notesSlice/CreateNote", (payload) => {
  return apiCall({ url: NOTES.createNote(payload), method: "POST", data: payload }).then((response) => {
    return response;
  });
});

export const UpdateNote = createAsyncThunk("notesSlice/UpdateNote", (payload) => {
  return apiCall({ url: NOTES.updateNote(payload), method: "POST", data: payload }).then((response) => {
    return response;
  });
});

export const DeleteNote = createAsyncThunk("notesSlice/DeleteNote", (note_id) => {
  return apiCall({ url: `${NOTES.deleteNote(note_id)}`, method: "DELETE", data: note_id }).then((response) => {
    return response;
  });
});

export const updateAppointmentNotes = createAsyncThunk("UpdateAppointmentNotes", (payload) => {
  const apiPayload = JSON.parse(JSON.stringify(payload));
  delete apiPayload.eventInstanceId;
  return apiCall({ url: NOTES.updateAppointmentNote(payload.eventInstanceId), method: "PUT", data: apiPayload }).then(
    (response) => {
      return response;
    }
  );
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
    builder.addCase(updateAppointmentNotes.pending, (state) => {
      state.updateAppointmentNotes.loading = true;
      state.updateAppointmentNotes.data = [];
      state.updateAppointmentNotes.error = "";
    });
    builder.addCase(updateAppointmentNotes.fulfilled, (state, action) => {
      state.updateAppointmentNotes.loading = false;
      state.updateAppointmentNotes.data = action.payload;
      state.updateAppointmentNotes.error = "";
    });
    builder.addCase(updateAppointmentNotes.rejected, (state, action) => {
      state.updateAppointmentNotes.loading = false;
      state.updateAppointmentNotes.error = action.error.message;
    });
  }
});

export default notesSlice.reducer;
