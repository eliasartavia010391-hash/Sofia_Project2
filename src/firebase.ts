import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Reemplazar con las credenciales reales de Firebase del usuario
const firebaseConfig = {
  apiKey: "AIzaSyDptrhP9o-PtgeRNX7LFx9wYc0KlB6nOP8",
  authDomain: "sofia-project-60bc7.firebaseapp.com",
  projectId: "sofia-project-60bc7",
  storageBucket: "sofia-project-60bc7.firebasestorage.app",
  messagingSenderId: "1087108104843",
  appId: "1:1087108104843:web:bfebfdd87690d8d6320a8e",
  measurementId: "G-Y9W03VDGF5"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
