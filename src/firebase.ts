import { initializeApp } from "firebase/app";

// TODO: Reemplazar con las credenciales reales de Firebase del usuario
const firebaseConfig = {
  apiKey: "API_KEY_AQUI",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios vacíos listos para ser configurados
export const auth = {}; // getAuth(app);
export const db = {}; // getFirestore(app);

export default app;
