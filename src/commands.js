
import { loadNotes, saveNotes } from './store.js';

export async function add(text) {
  if (!text) throw new Error('Usage: add <text>');

  const notes = await loadNotes();
  const id = notes.length ? notes.at(-1).id + 1 : 1;

  notes.push({
    id,
    text,
    createdAt: new Date().toISOString()
  });

  await saveNotes(notes);

  console.log(`Added #${id}: ${text}`);
}

export async function list() {
  const notes = await loadNotes();

  for (const n of notes) {
    console.log(`#${n.id}  ${n.text}`);
  }
}
