
import fs from "node:fs";
import path from "node:path";

const file = process.env.NOTES_FILE || "data/notes.json";

export function getNotes() {
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "[]");
  }

  const data = fs.readFileSync(file, "utf-8");

  return JSON.parse(data);
}

export function saveNotes(notes) {
  fs.mkdirSync(path.dirname(file), { recursive: true });

  fs.writeFileSync(file, JSON.stringify(notes, null, 2));
}
