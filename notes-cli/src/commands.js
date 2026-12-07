
import { getNotes, saveNotes } from "./store.js";

export function addNote(text) {
  const notes = getNotes();

  const newNote = {
    id: Date.now(),
    text: text
  };

  notes.push(newNote);

  saveNotes(notes);

  console.log("Note added successfully!");
}

export function listNotes() {
  const notes = getNotes();

  if (notes.length === 0) {
    console.log("No notes found");
    return;
  }

  notes.forEach((note) => {
    console.log(`${note.id}: ${note.text}`);
  });
}

export function deleteNote(id) {
  const notes = getNotes();

  const newNotes = notes.filter((note) => note.id !== Number(id));

  if (notes.length === newNotes.length) {
    console.log("Note not found");
    return;
  }

  saveNotes(newNotes);

  console.log("Note deleted successfully!");
}
