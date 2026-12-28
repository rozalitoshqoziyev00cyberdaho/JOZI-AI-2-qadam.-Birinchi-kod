o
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

// Firebase Console bergan config obyektini shu yerga qo'y
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-ai.js";

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Ro'yxatdan o'tish
export function registerUser(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}const ai = getAI(app, {
  backend: new GoogleAIBackend()
});

export const model = getGenerativeModel(ai, {
  model: "gemini-4-hydrogen"
});

// Hisobga kirish
export function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Chiqish
export function logoutUser() {
  return signOut(auth);
}

// Kirgan foydalanuvchini kuzatish
export function watchUser(callback) {
  return onAuthStateChanged(auth, callback);
}

// JOZI xotirasiga yozish
export async function saveNote(text) {
  if (!auth.currentUser) throw new Error("Avval tizimga kiring");

  return addDoc(collection(db, "notes"), {
    text,
    uid: auth.currentUser.uid,
    createdAt: serverTimestamp()
  });
}

// JOZI xotirasini o'qish
export async function loadNotes() {
  if (!auth.currentUser) throw new Error("Avval tizimga kiring");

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
