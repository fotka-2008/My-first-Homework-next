
import { addNote, listNotes, deleteNote } from "./commands.js";

const command = process.argv[2];
const value = process.argv.slice(3).join(" ");

if (command === "add") {
  if (!value) {
    console.log("Please enter a note");
  } else {
    addNote(value);
  }
} else if (command === "list") {
  listNotes();
} else if (command === "delete") {
  if (!value) {
    console.log("Please enter note ID");
  } else {
    deleteNote(value);
  }
} else {
  console.log("Available commands: add, list, delete");
}
