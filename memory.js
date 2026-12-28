import {
  saveNote,
  loadNotes
} from "./firebase.js";

export async function remember(text) {
  if (!text || !text.trim()) return;

  try {
    await saveNote(text.trim());
    return "Memory saved successfully.";
  } catch (error) {
    console.error("Memory error:", error);
    return "Could not save memory.";
  }
}

export async function getMemories() {
  try {
    return await loadNotes();
  } catch (error) {
    console.error("Memory loading error:", error);
    return [];
  }
}