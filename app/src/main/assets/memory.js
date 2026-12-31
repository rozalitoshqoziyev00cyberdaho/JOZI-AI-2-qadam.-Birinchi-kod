import {
  saveNote,
  loadNotes
} from "./firebase.js";

export async function remember(text) {
  if (!text || !text.trim()) return;

  try {
    await saveNote(text.trim());
    return "Xotiraga saqlandi.";
  } catch (error) {
    console.error("Memory error:", error);
    return "Xotiraga saqlashda xatolik.";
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