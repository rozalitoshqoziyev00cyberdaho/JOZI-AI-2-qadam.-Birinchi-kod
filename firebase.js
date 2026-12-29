
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-ai.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "jozi-ai.firebaseapp.com",
  projectId: "jozi-ai",
  storageBucket: "jozi-ai.firebasestorage.app",
  messagingSenderId: "674447800304",
  appId: "PASTE_YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Initialize Gemini
const ai = getAI(app, {
  backend: new GoogleAIBackend()
});

export const model = getGenerativeModel(ai, {
  model: "gemini-4-hydrogen"
});

// Register
export function registerUser(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

// Login
export function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Logout
export function logoutUser() {
  return signOut(auth);
}

// Watch user
export function watchUser(callback) {
  return onAuthStateChanged(auth, callback);
}

// Save memory
export async function saveNote(text) {
  if (!auth.currentUser) {
    throw new Error("Avval tizimga kiring");
  }

  return addDoc(collection(db, "notes"), {
    text,
    uid: auth.currentUser.uid,
    createdAt: serverTimestamp()
  });
}

// Load memory
export async function loadNotes() {
  if (!auth.currentUser) {
    throw new Error("Avval tizimga kiring");
  }

  const q = query(
    collection(db, "notes"),
    where("uid", "==", auth.currentUser.uid),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

